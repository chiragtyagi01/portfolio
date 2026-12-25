import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { siteConfig } from "@/data/site";
// @ts-expect-error Next.js handles CSS imports through its bundler.
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const script = Caveat({ subsets: ["latin"], variable: "--font-script" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const shareTitle = `${siteConfig.name} — Full-Stack Developer`;
const shareDescription =
  "Full-Stack Developer building fast, scalable web apps with Next.js, TypeScript, React, Node.js, and Supabase. Explore featured projects, engineering blog posts, and resume.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: shareTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: shareDescription,
  keywords: [
    "Chirag Tyagi",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "MERN Stack",
    "React",
    "Node.js",
    "Supabase",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: shareTitle,
    description: shareDescription,
    images: [
      {
        url: "/og-card.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Full-Stack Developer Portfolio`,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    creator: "@I_am_Chirag28",
    images: [
      {
        url: "/og-card.jpg",
        alt: `${siteConfig.name} — Full-Stack Developer Portfolio`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${script.variable} ${mono.variable}`}
    ><head>

      <meta
        name="google-site-verification"
        content="bte0FkNLlVkxzIzjv5mfp1HaHmYuAEMdhsx4oWxFGrU"
      />
    </head>
      <body className="font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
