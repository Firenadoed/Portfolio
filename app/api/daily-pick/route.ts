import { NextResponse } from "next/server";

const MAL_CLIENT_ID = process.env.MAL_CLIENT_ID!;
const MAL_USERNAME = "Firenado";
const MAL_BASE = "https://api.myanimelist.net/v2";

const FIELDS = "id,title,main_picture,mean,synopsis,genres,num_episodes,start_date,status,media_type";
const MANGA_FIELDS = "id,title,main_picture,mean,synopsis,genres,num_chapters,start_date,status,media_type";

// Pick a deterministic item based on today's date
function pickOfTheDay<T>(items: T[]): T {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return items[dayOfYear % items.length];
}

async function fetchMALList(type: "anime" | "manga", status: string) {
  const fields = type === "anime" ? FIELDS : MANGA_FIELDS;
  const url = `${MAL_BASE}/users/${MAL_USERNAME}/${type}list?fields=${fields}&status=${status}&limit=1000&nsfw=false`;

  const res = await fetch(url, {
    headers: { "X-MAL-CLIENT-ID": MAL_CLIENT_ID },
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!res.ok) {
    throw new Error(`MAL API error: ${res.status} for ${type}list`);
  }

  const data = await res.json();
  return data.data as Array<{ node: Record<string, unknown>; list_status: Record<string, unknown> }>;
}

export async function GET() {
  try {
    // Fetch completed + watching/reading lists and merge them
    const [animeCompleted, animeWatching, mangaCompleted, mangaReading] = await Promise.all([
      fetchMALList("anime", "completed").catch(() => []),
      fetchMALList("anime", "watching").catch(() => []),
      fetchMALList("manga", "completed").catch(() => []),
      fetchMALList("manga", "reading").catch(() => []),
    ]);

    const allAnime = [...animeCompleted, ...animeWatching];
    const allManga = [...mangaCompleted, ...mangaReading];

    // Only pick from entries with a cover image and a score
    const scoredAnime = allAnime.filter(
      (entry) => entry.node.main_picture && (entry.node.mean || entry.list_status)
    );
    const scoredManga = allManga.filter(
      (entry) => entry.node.main_picture && (entry.node.mean || entry.list_status)
    );

    if (!scoredAnime.length && !scoredManga.length) {
      return NextResponse.json({ error: "No entries found" }, { status: 404 });
    }

    const animeOfTheDay = scoredAnime.length ? pickOfTheDay(scoredAnime) : null;
    const mangaOfTheDay = scoredManga.length ? pickOfTheDay(scoredManga) : null;

    return NextResponse.json({
      anime: animeOfTheDay
        ? {
            id: animeOfTheDay.node.id,
            title: animeOfTheDay.node.title,
            image: (animeOfTheDay.node.main_picture as { medium?: string; large?: string })?.large
              || (animeOfTheDay.node.main_picture as { medium?: string; large?: string })?.medium,
            score: animeOfTheDay.node.mean ?? null,
            synopsis: animeOfTheDay.node.synopsis ?? null,
            genres: (animeOfTheDay.node.genres as Array<{ name: string }> | null)?.map((g) => g.name) ?? [],
            episodes: animeOfTheDay.node.num_episodes ?? null,
            status: animeOfTheDay.list_status?.status ?? null,
            userScore: animeOfTheDay.list_status?.score ?? null,
            url: `https://myanimelist.net/anime/${animeOfTheDay.node.id}`,
          }
        : null,
      manga: mangaOfTheDay
        ? {
            id: mangaOfTheDay.node.id,
            title: mangaOfTheDay.node.title,
            image: (mangaOfTheDay.node.main_picture as { medium?: string; large?: string })?.large
              || (mangaOfTheDay.node.main_picture as { medium?: string; large?: string })?.medium,
            score: mangaOfTheDay.node.mean ?? null,
            synopsis: mangaOfTheDay.node.synopsis ?? null,
            genres: (mangaOfTheDay.node.genres as Array<{ name: string }> | null)?.map((g) => g.name) ?? [],
            chapters: mangaOfTheDay.node.num_chapters ?? null,
            status: mangaOfTheDay.list_status?.status ?? null,
            userScore: mangaOfTheDay.list_status?.score ?? null,
            url: `https://myanimelist.net/manga/${mangaOfTheDay.node.id}`,
          }
        : null,
    });
  } catch (error) {
    console.error("Daily pick error:", error);
    return NextResponse.json(
      { error: "Failed to fetch from MyAnimeList" },
      { status: 500 }
    );
  }
}
