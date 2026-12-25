import { NextResponse } from "next/server";

export async function GET() {
  const username = (process.env.CHESS_USERNAME || "iChiragTyagi").toLowerCase();
  try {
    const res = await fetch(`https://api.chess.com/pub/player/${username}/stats`, {
      headers: { "User-Agent": "chirag-portfolio-app" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Chess.com unavailable");
    const data = await res.json();
    return NextResponse.json({
      rapid: data?.chess_rapid?.last?.rating ?? null,
      blitz: data?.chess_blitz?.last?.rating ?? null,
      bullet: data?.chess_bullet?.last?.rating ?? null,
      puzzle: data?.tactics?.highest?.rating ?? null,
    });
  } catch {
    return NextResponse.json({ rapid: null, blitz: null, bullet: null, puzzle: null });
  }
}
