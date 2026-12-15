export type AnimeGenre = {
  mal_id: number;
  name: string;
};

export type AnimeStudio = {
  mal_id: number;
  name: string;
};

export type AnimeTrailer = {
  youtube_id?: string | null;
  url?: string | null;
  embed_url?: string | null;
  images?: {
    image_url?: string | null;
    medium_image_url?: string | null;
    large_image_url?: string | null;
    maximum_image_url?: string | null;
  };
};

export type Anime = {
  mal_id: number;
  title: string;
  title_english?: string | null;
  title_japanese?: string | null;
  score: number | null;
  scored_by?: number | null;
  rank?: number | null;
  popularity?: number | null;
  episodes?: number | null;
  duration?: string | null;
  type?: string | null;
  status?: string | null;
  season?: string | null;
  year?: number | null;
  rating?: string | null;
  synopsis?: string | null;
  source?: string | null;
  aired?: {
    string?: string | null;
  };
  broadcast?: {
    day?: string | null;
    time?: string | null;
    timezone?: string | null;
    string?: string | null;
  };
  genres?: AnimeGenre[];
  studios?: AnimeStudio[];
  trailer?: AnimeTrailer;
  images: {
    jpg: {
      image_url: string;
      small_image_url?: string;
      large_image_url?: string;
    };
    webp?: {
      image_url: string;
      small_image_url?: string;
      large_image_url?: string;
    };
  };
};

export const DASHBOARD_GENRES = [
  { id: 0, slug: "trending", name: "Trending" },
  { id: 1, slug: "action", name: "Action" },
  { id: 2, slug: "adventure", name: "Adventure" },
  { id: 4, slug: "comedy", name: "Comedy" },
  { id: 8, slug: "drama", name: "Drama" },
  { id: 10, slug: "fantasy", name: "Fantasy" },
  { id: 7, slug: "mystery", name: "Mystery" },
  { id: 22, slug: "romance", name: "Romance" },
  { id: 24, slug: "sci-fi", name: "Sci-Fi" },
  { id: 36, slug: "slice-of-life", name: "Slice of Life" },
  { id: 37, slug: "supernatural", name: "Supernatural" },
] as const;

export function removeDuplicates(anime: Anime[]): Anime[] {
  return anime.filter(
    (item, index, self) =>
      index === self.findIndex((a) => a.mal_id === item.mal_id)
  );
}

export function filterSafeAnime(anime: Anime[]): Anime[] {
  return anime.filter(
    (item) =>
      item.rating !== "Rx - Hentai" &&
      item.rating !== "R+ - Mild Nudity"
  );
}

async function fetchJikanList(
  url: string,
  revalidate = 1800
): Promise<Anime[]> {
  try {
    const response = await fetch(url, {
      next: { revalidate },
    });

    if (!response.ok) {
      console.error(`Jikan API error (${response.status}): ${url}`);
      return [];
    }

    const data = await response.json();
    if (!Array.isArray(data.data)) {
      return [];
    }

    return filterSafeAnime(removeDuplicates(data.data));
  } catch (error) {
    console.error(`Failed to fetch Jikan URL (${url}):`, error);
    return [];
  }
}

export async function getTopAnime(limit = 20): Promise<Anime[]> {
  return fetchJikanList(
    `https://api.jikan.moe/v4/top/anime?sfw=true&limit=${limit}`,
    3600
  );
}

export async function getTrendingAnime(limit = 20): Promise<Anime[]> {
  return fetchJikanList(
    `https://api.jikan.moe/v4/seasons/now?sfw=true&limit=${limit}`,
    1800
  );
}

export async function getAnimeByGenre(
  genreId: number,
  limit = 15,
  type?: string
): Promise<Anime[]> {
  const params = new URLSearchParams({
    genres: String(genreId),
    order_by: "score",
    sort: "desc",
    sfw: "true",
    limit: String(limit),
  });
  if (type && type !== "all") {
    params.set("type", type);
  }
  return fetchJikanList(
    `https://api.jikan.moe/v4/anime?${params.toString()}`,
    1800
  );
}

export async function searchAnime(
  query: string,
  limit = 16
): Promise<Anime[]> {
  return fetchJikanList(
    `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(
      query
    )}&sfw=true&limit=${limit}`,
    600
  );
}

export async function getAnimeById(id: string): Promise<Anime> {
  const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch anime detail: ${response.status}`);
  }

  const data = await response.json();

  if (!data.data) {
    throw new Error("Invalid anime detail API response");
  }

  return data.data;
}
