export type Anime = {
  mal_id: number;
  title: string;
  score: number;
  rating?: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url?: string;
    };
  };
};

function removeDuplicates(anime: Anime[]): Anime[] {
  return anime.filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (a) => a.mal_id === item.mal_id
      )
  );
}

function filterSafeAnime(anime: Anime[]): Anime[] {
  return anime.filter(
    (item) =>
      item.rating !== "Rx - Hentai" &&
      item.rating !== "R+ - Mild Nudity"
  );
}

export async function getTopAnime(): Promise<Anime[]> {
  try {
    const response = await fetch(
      "https://api.jikan.moe/v4/top/anime",
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      console.error(
        `Jikan API error: ${response.status}`
      );

      return [];
    }

    const data = await response.json();

    if (!Array.isArray(data.data)) {
      return [];
    }

    return filterSafeAnime(
      removeDuplicates(data.data)
    );
  } catch (error) {
    console.error("Failed to fetch top anime:", error);

    return [];
  }
}

export async function getTrendingAnime(): Promise<Anime[]> {
  try {
    const response = await fetch(
      "https://api.jikan.moe/v4/seasons/now",
      {
        next: {
          revalidate: 1800,
        },
      }
    );

    if (!response.ok) {
      console.error(`Jikan trending API error: ${response.status}`);
      return [];
    }

    const data = await response.json();

    if (!Array.isArray(data.data)) {
      return [];
    }

    return filterSafeAnime(
      removeDuplicates(data.data)
    );
  } catch (error) {
    console.error("Failed to fetch trending anime:", error);
    return [];
  }
}

export async function searchAnime(
  query: string
): Promise<Anime[]> {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(
      query
    )}&limit=12`
  );

  if (!response.ok) {
    throw new Error(
      `Failed to search anime: ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data.data)) {
    throw new Error("Invalid search anime API response");
  }

  return filterSafeAnime(
    removeDuplicates(data.data)
  );
}

export async function getAnimeById(id: string) {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime/${id}`
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch anime detail: ${response.status}`
    );
  }

  const data = await response.json();

  if (!data.data) {
    throw new Error("Invalid anime detail API response");
  }

  return data.data;
}