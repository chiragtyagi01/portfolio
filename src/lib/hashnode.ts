import { getAllPosts, getPostBySlug, type BlogPostMeta } from "@/lib/mdx";

export interface UnifiedPost extends BlogPostMeta {
  source: "hashnode" | "local";
  coverImage?: string;
  insights: string[];
  markdownContent?: string;
  htmlContent?: string;
  hashnodeUrl?: string;
}

function normalizeHost(raw?: string): string {
  const cleaned = (raw || "chiragtyagi.hashnode.dev")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
  return cleaned || "chiragtyagi.hashnode.dev";
}

function unwrapCdata(val: string): string {
  const trimmed = val.trim();
  if (trimmed.startsWith("<![CDATA[") && trimmed.endsWith("]]>")) {
    return trimmed.slice(9, -3).trim();
  }
  return trimmed
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? unwrapCdata(match[1]) : "";
}

function extractAllTags(block: string, tag: string): string[] {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  const results: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(block)) !== null) {
    const cleaned = unwrapCdata(match[1]).trim();
    if (cleaned) results.push(cleaned);
  }
  return results;
}

function extractCoverImage(block: string): string | undefined {
  const enclosure = block.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
  if (enclosure?.[1]) return enclosure[1];
  const coverTag = extractTag(block, "cover_image");
  return coverTag || undefined;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function deriveInsights(brief: string, html: string, tags: string[]): string[] {
  const insights: string[] = [];
  if (brief.length > 20) {
    insights.push(brief.slice(0, 130) + (brief.length > 130 ? "..." : ""));
  }

  const headingRegex = /<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi;
  const headings: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = headingRegex.exec(html)) !== null && headings.length < 2) {
    const text = stripHtml(m[1]);
    if (text.length > 6 && text.length < 80) headings.push(text);
  }

  if (headings.length > 0) {
    insights.push(`Covers: ${headings.join(" · ")}`);
  } else if (tags.length > 0) {
    insights.push(`Topics: ${tags.slice(0, 3).join(", ")}`);
  }

  return insights.slice(0, 2);
}

function parseRssFeed(xml: string, host: string): UnifiedPost[] {
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi);
  if (!itemMatches) return [];

  const posts: UnifiedPost[] = [];

  for (const item of itemMatches) {
    const title = extractTag(item, "title");
    const link = extractTag(item, "link") || extractTag(item, "guid");
    if (!title || !link) continue;

    let slug = "";
    try {
      const parsedUrl = new URL(link);
      slug = parsedUrl.pathname.replace(/^\/+|\/+$/g, "").split("/").pop() || "";
    } catch {
      slug = link.replace(/^https?:\/\/[^/]+\//i, "").replace(/\/+$/, "");
    }
    if (!slug) continue;

    const description = stripHtml(extractTag(item, "description"));
    const htmlContent = extractTag(item, "content:encoded");
    const pubDateRaw = extractTag(item, "pubDate");
    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : null;
    const date =
      parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toISOString().slice(0, 10)
        : "2026-01-01";

    const tags = extractAllTags(item, "category");
    const coverImage = extractCoverImage(item);
    const plainWords = stripHtml(htmlContent || description)
      .split(/\s+/)
      .filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(plainWords / 220));

    posts.push({
      slug,
      title,
      excerpt: description || stripHtml(htmlContent).slice(0, 180),
      date,
      tags,
      readingTime: `${minutes} min read`,
      source: "hashnode",
      coverImage,
      hashnodeUrl: link.startsWith("http") ? link : `https://${host}/${slug}`,
      htmlContent: htmlContent || undefined,
      insights: deriveInsights(description, htmlContent, tags),
    });
  }

  return posts;
}

async function fetchHashnodeRss(host: string): Promise<UnifiedPost[]> {
  const rssUrl = `https://${host}/rss.xml`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(rssUrl, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      next: { revalidate: 300 },
      signal: controller.signal,
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssFeed(xml, host);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

export async function getUnifiedBlogPosts(): Promise<UnifiedPost[]> {
  const host = normalizeHost(
    process.env.HASHNODE_HOST || process.env.NEXT_PUBLIC_HASHNODE_HOST
  );

  const localBackup: UnifiedPost[] = getAllPosts().map((p) => {
    const full = getPostBySlug(p.slug);
    return {
      ...p,
      source: "local",
      coverImage: `././images/blog/studybuddy.png`,
      insights: [
        "Role-based JWT auth separating instructor & student flows",
        "Cloudinary media uploads paired with Razorpay verification",
      ],
      markdownContent: full?.content,
    };
  });

  const hashnodePosts = await fetchHashnodeRss(host);
  if (hashnodePosts.length === 0) return localBackup;

  const seen = new Set(hashnodePosts.map((p) => p.slug));
  const combined = [
    ...hashnodePosts,
    ...localBackup.filter((p) => !seen.has(p.slug)),
  ];
  return combined.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getUnifiedPostBySlug(slug: string): Promise<UnifiedPost | null> {
  const all = await getUnifiedBlogPosts();
  return all.find((p) => p.slug === slug) || null;
}
