import { NextRequest, NextResponse } from "next/server";
import {
  getAnimeByGenre,
  getTopAnime,
  getTrendingAnime,
} from "@/services/anime";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const genreParam = searchParams.get("genre");
  const typeParam = searchParams.get("type") ?? undefined;
  const limitParam = Number(searchParams.get("limit") ?? "15");
  const limit = Number.isFinite(limitParam)
    ? Math.min(Math.max(limitParam, 1), 25)
    : 15;

  if (!genreParam || genreParam === "0" || genreParam === "trending") {
    const trending = await getTrendingAnime(limit);
    const data = trending.length > 0 ? trending : await getTopAnime(limit);
    return NextResponse.json({ data });
  }

  const genreId = Number(genreParam);
  if (!Number.isInteger(genreId) || genreId <= 0) {
    return NextResponse.json(
      { error: "Invalid genre parameter", data: [] },
      { status: 400 }
    );
  }

  const data = await getAnimeByGenre(genreId, limit, typeParam);
  return NextResponse.json({ data });
}
