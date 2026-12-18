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
  bannerImage?: string | null;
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

export const EXPLORE_GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mecha",
  "Music",
  "Mystery",
  "Psychological",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
] as const;

export type DiscoverFilters = {
  q?: string;
  genre?: string;
  season?: string;
  year?: number;
  status?: string;
  format?: string;
  sort?: string;
  page?: number;
  perPage?: number;
};

export type DiscoverPageInfo = {
  currentPage: number;
  lastPage: number;
  hasNextPage: boolean;
  total: number;
};

export type DiscoverResult = {
  items: Anime[];
  pageInfo: DiscoverPageInfo;
};

export type AnimeCharacter = {
  id: number;
  name: string;
  image: string;
  role: string;
  voiceActor?: {
    id: number;
    name: string;
    image: string;
    language: string;
  } | null;
};

export type AnimeDetail = Anime & {
  characters: AnimeCharacter[];
  recommendations: Anime[];
};

export type AiringScheduleItem = {
  id: number;
  airingAt: number; // unix seconds
  episode: number;
  anime: Anime;
};

export type DirectoryCharacter = {
  id: number;
  name: string;
  nativeName?: string | null;
  image: string;
  favourites: number;
  primaryAnime?: {
    id: number;
    title: string;
    title_english?: string | null;
  } | null;
};

export type CharactersResult = {
  items: DirectoryCharacter[];
  pageInfo: {
    currentPage: number;
    lastPage: number;
    hasNextPage: boolean;
  };
};

const ANILIST_ENDPOINT = "https://graphql.anilist.co";

type AniListMedia = {
  id: number;
  idMal?: number | null;
  title: {
    romaji?: string | null;
    english?: string | null;
    native?: string | null;
  };
  description?: string | null;
  averageScore?: number | null;
  popularity?: number | null;
  episodes?: number | null;
  duration?: number | null;
  format?: string | null;
  status?: string | null;
  season?: string | null;
  seasonYear?: number | null;
  source?: string | null;
  isAdult?: boolean | null;
  genres?: string[] | null;
  bannerImage?: string | null;
  coverImage?: {
    extraLarge?: string | null;
    large?: string | null;
    medium?: string | null;
  } | null;
  trailer?: {
    id?: string | null;
    site?: string | null;
    thumbnail?: string | null;
  } | null;
  studios?: {
    nodes?: { id: number; name: string }[] | null;
  } | null;
  rankings?: {
    rank: number;
    type: string;
    allTime: boolean;
  }[] | null;
};

const MEDIA_FIELDS = `
  id
  idMal
  title {
    romaji
    english
    native
  }
  description(asHtml: false)
  averageScore
  popularity
  episodes
  duration
  format
  status
  season
  seasonYear
  source
  isAdult
  genres
  bannerImage
  coverImage {
    extraLarge
    large
    medium
  }
  trailer {
    id
    site
    thumbnail
  }
  studios(isMain: true) {
    nodes {
      id
      name
    }
  }
  rankings {
    rank
    type
    allTime
  }
`;

function stripHtml(text?: string | null): string | null {
  if (!text) return null;
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function formatStatus(status?: string | null): string | null {
  switch (status) {
    case "RELEASING":
      return "Currently Airing";
    case "FINISHED":
      return "Finished Airing";
    case "NOT_YET_RELEASED":
      return "Not yet aired";
    default:
      return status ?? null;
  }
}

function mapAniListToAnime(media: AniListMedia): Anime {
  const posterLarge =
    media.coverImage?.extraLarge ||
    media.coverImage?.large ||
    media.coverImage?.medium ||
    "";
  const posterMedium = media.coverImage?.large || posterLarge;
  const isYoutube = media.trailer?.site?.toLowerCase() === "youtube";
  const youtubeId = isYoutube ? media.trailer?.id ?? null : null;
  const ratedRank = media.rankings?.find(
    (r) => r.type === "RATED" && r.allTime
  )?.rank;
  const popRank = media.rankings?.find(
    (r) => r.type === "POPULAR" && r.allTime
  )?.rank;

  return {
    mal_id: media.id,
    title: media.title.romaji || media.title.english || "Untitled",
    title_english: media.title.english ?? null,
    title_japanese: media.title.native ?? null,
    score:
      typeof media.averageScore === "number"
        ? Number((media.averageScore / 10).toFixed(2))
        : null,
    rank: ratedRank ?? null,
    popularity: popRank ?? media.popularity ?? null,
    episodes: media.episodes ?? null,
    duration: media.duration ? `${media.duration} min per ep` : null,
    type: media.format ? media.format.replace("_", " ") : "TV",
    status: formatStatus(media.status),
    season: media.season
      ? media.season.charAt(0) + media.season.slice(1).toLowerCase()
      : null,
    year: media.seasonYear ?? null,
    rating: media.isAdult ? "Rx - Hentai" : "PG-13",
    synopsis: stripHtml(media.description),
    source: media.source
      ? media.source
          .replace(/_/g, " ")
          .toLowerCase()
          .replace(/^\w/, (c) => c.toUpperCase())
      : null,
    bannerImage: media.bannerImage ?? null,
    genres: (media.genres ?? []).map((name, idx) => ({
      mal_id: idx + 1,
      name,
    })),
    studios: (media.studios?.nodes ?? []).map((s) => ({
      mal_id: s.id,
      name: s.name,
    })),
    trailer: {
      youtube_id: youtubeId,
      url: youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : null,
      embed_url: youtubeId
        ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`
        : null,
      images: {
        maximum_image_url:
          media.bannerImage ||
          (youtubeId
            ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
            : null),
        large_image_url: media.bannerImage || media.trailer?.thumbnail || null,
      },
    },
    images: {
      jpg: {
        image_url: posterMedium,
        large_image_url: posterLarge,
        small_image_url: media.coverImage?.medium ?? posterMedium,
      },
      webp: {
        image_url: posterMedium,
        large_image_url: posterLarge,
      },
    },
  };
}

async function queryAniList<T>(
  query: string,
  variables: Record<string, unknown>,
  revalidate = 1800
): Promise<T | null> {
  try {
    const response = await fetch(ANILIST_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate },
    });

    if (!response.ok) {
      console.error(`AniList API error (${response.status})`);
      return null;
    }

    const json = await response.json();
    if (json.errors) {
      console.error("AniList GraphQL errors:", json.errors);
      return null;
    }

    return (json.data as T) ?? null;
  } catch (error) {
    console.error("Failed to fetch AniList API:", error);
    return null;
  }
}

export async function getTrendingAnime(limit = 20): Promise<Anime[]> {
  const query = `
    query ($perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(type: ANIME, isAdult: false, sort: [TRENDING_DESC, POPULARITY_DESC]) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await queryAniList<{ Page: { media: AniListMedia[] } }>(
    query,
    { perPage: limit },
    1800
  );

  return (data?.Page?.media ?? []).map(mapAniListToAnime);
}

export async function getTopAnime(limit = 20): Promise<Anime[]> {
  const query = `
    query ($perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(type: ANIME, isAdult: false, sort: [SCORE_DESC, POPULARITY_DESC]) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await queryAniList<{ Page: { media: AniListMedia[] } }>(
    query,
    { perPage: limit },
    3600
  );

  return (data?.Page?.media ?? []).map(mapAniListToAnime);
}

function mapFormatFilter(type?: string): string | undefined {
  if (!type || type === "all") return undefined;
  const upper = type.toUpperCase();
  if (["TV", "MOVIE", "OVA", "ONA", "SPECIAL"].includes(upper)) {
    return upper;
  }
  return undefined;
}

export async function getAnimeByGenre(
  genreId: number,
  limit = 15,
  type?: string
): Promise<Anime[]> {
  const genreEntry = DASHBOARD_GENRES.find((g) => g.id === genreId);
  if (!genreEntry || genreEntry.id === 0) {
    return getTrendingAnime(limit);
  }

  const format = mapFormatFilter(type);
  const query = `
    query ($perPage: Int, $genre: String, $format: MediaFormat) {
      Page(page: 1, perPage: $perPage) {
        media(
          type: ANIME
          isAdult: false
          genre: $genre
          format: $format
          sort: [POPULARITY_DESC, SCORE_DESC]
        ) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await queryAniList<{ Page: { media: AniListMedia[] } }>(
    query,
    { perPage: limit, genre: genreEntry.name, format },
    1800
  );

  return (data?.Page?.media ?? []).map(mapAniListToAnime);
}

export async function searchAnime(
  queryText: string,
  limit = 16
): Promise<Anime[]> {
  const query = `
    query ($perPage: Int, $search: String) {
      Page(page: 1, perPage: $perPage) {
        media(type: ANIME, isAdult: false, search: $search, sort: [SEARCH_MATCH, POPULARITY_DESC]) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await queryAniList<{ Page: { media: AniListMedia[] } }>(
    query,
    { perPage: limit, search: queryText },
    600
  );

  return (data?.Page?.media ?? []).map(mapAniListToAnime);
}

export async function getAnimeById(id: string): Promise<Anime> {
  const numericId = Number(id);
  const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        ${MEDIA_FIELDS}
      }
    }
  `;

  const data = await queryAniList<{ Media: AniListMedia | null }>(
    query,
    { id: numericId },
    3600
  );

  if (data?.Media) {
    return mapAniListToAnime(data.Media);
  }

  // Fallback: lookup by legacy MAL ID if user opened an old bookmarked MAL URL
  const malQuery = `
    query ($idMal: Int) {
      Media(idMal: $idMal, type: ANIME) {
        ${MEDIA_FIELDS}
      }
    }
  `;
  const malData = await queryAniList<{ Media: AniListMedia | null }>(
    malQuery,
    { idMal: numericId },
    3600
  );

  if (malData?.Media) {
    return mapAniListToAnime(malData.Media);
  }

  throw new Error(`Anime not found for id: ${id}`);
}

const VALID_SEASONS = new Set(["WINTER", "SPRING", "SUMMER", "FALL"]);
const VALID_STATUSES = new Set(["RELEASING", "FINISHED", "NOT_YET_RELEASED"]);
const VALID_FORMATS = new Set(["TV", "MOVIE", "OVA", "ONA", "SPECIAL"]);
const VALID_SORTS = new Set([
  "TRENDING_DESC",
  "POPULARITY_DESC",
  "SCORE_DESC",
  "START_DATE_DESC",
  "FAVOURITES_DESC",
]);

export async function discoverAnime(
  filters: DiscoverFilters = {}
): Promise<DiscoverResult> {
  const page = Math.max(1, filters.page ?? 1);
  const perPage = Math.min(25, Math.max(1, filters.perPage ?? 20));
  const search = filters.q?.trim() || undefined;
  const genre = filters.genre?.trim() || undefined;
  const seasonUpper = filters.season?.toUpperCase();
  const season =
    seasonUpper && VALID_SEASONS.has(seasonUpper) ? seasonUpper : undefined;
  const seasonYear =
    filters.year && filters.year >= 1960 && filters.year <= 2030
      ? filters.year
      : undefined;
  const statusUpper = filters.status?.toUpperCase();
  const status =
    statusUpper && VALID_STATUSES.has(statusUpper) ? statusUpper : undefined;
  const formatUpper = filters.format?.toUpperCase();
  const format =
    formatUpper && VALID_FORMATS.has(formatUpper) ? formatUpper : undefined;
  const sortUpper = filters.sort?.toUpperCase();
  const sort =
    sortUpper && VALID_SORTS.has(sortUpper)
      ? [sortUpper]
      : search
        ? ["SEARCH_MATCH", "POPULARITY_DESC"]
        : ["TRENDING_DESC", "POPULARITY_DESC"];

  const query = `
    query (
      $page: Int
      $perPage: Int
      $search: String
      $genre: String
      $season: MediaSeason
      $seasonYear: Int
      $status: MediaStatus
      $format: MediaFormat
      $sort: [MediaSort]
    ) {
      Page(page: $page, perPage: $perPage) {
        pageInfo {
          currentPage
          lastPage
          hasNextPage
          total
        }
        media(
          type: ANIME
          isAdult: false
          search: $search
          genre: $genre
          season: $season
          seasonYear: $seasonYear
          status: $status
          format: $format
          sort: $sort
        ) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await queryAniList<{
    Page: {
      pageInfo: DiscoverPageInfo;
      media: AniListMedia[];
    };
  }>(
    query,
    {
      page,
      perPage,
      search,
      genre,
      season,
      seasonYear,
      status,
      format,
      sort,
    },
    600
  );

  if (!data?.Page) {
    return {
      items: [],
      pageInfo: {
        currentPage: page,
        lastPage: 1,
        hasNextPage: false,
        total: 0,
      },
    };
  }

  return {
    items: data.Page.media.map(mapAniListToAnime),
    pageInfo: {
      currentPage: data.Page.pageInfo.currentPage ?? page,
      lastPage: Math.max(1, data.Page.pageInfo.lastPage ?? 1),
      hasNextPage: Boolean(data.Page.pageInfo.hasNextPage),
      total: data.Page.pageInfo.total ?? data.Page.media.length,
    },
  };
}

type AniListDetailMedia = AniListMedia & {
  characters?: {
    edges?: Array<{
      role?: string | null;
      node?: {
        id: number;
        name?: { full?: string | null } | null;
        image?: { large?: string | null; medium?: string | null } | null;
      } | null;
      voiceActors?: Array<{
        id: number;
        name?: { full?: string | null } | null;
        image?: { large?: string | null; medium?: string | null } | null;
        languageV2?: string | null;
      }> | null;
    }> | null;
  } | null;
  recommendations?: {
    nodes?: Array<{
      mediaRecommendation?: AniListMedia | null;
    }> | null;
  } | null;
};

const DETAIL_MEDIA_FIELDS = `
  ${MEDIA_FIELDS}
  characters(page: 1, perPage: 12, sort: [ROLE, RELEVANCE, ID]) {
    edges {
      role
      node {
        id
        name {
          full
        }
        image {
          large
          medium
        }
      }
      voiceActors(language: JAPANESE, sort: [RELEVANCE, ID]) {
        id
        name {
          full
        }
        image {
          large
          medium
        }
        languageV2
      }
    }
  }
  recommendations(page: 1, perPage: 10, sort: [RATING_DESC]) {
    nodes {
      mediaRecommendation {
        ${MEDIA_FIELDS}
      }
    }
  }
`;

function mapAniListDetail(media: AniListDetailMedia): AnimeDetail {
  const base = mapAniListToAnime(media);

  const characters: AnimeCharacter[] = (media.characters?.edges ?? [])
    .filter((edge) => Boolean(edge.node))
    .map((edge) => {
      const node = edge.node!;
      const va = edge.voiceActors?.[0];
      return {
        id: node.id,
        name: node.name?.full ?? "Unknown",
        image: node.image?.large || node.image?.medium || "",
        role: edge.role
          ? edge.role.charAt(0) + edge.role.slice(1).toLowerCase()
          : "Supporting",
        voiceActor: va
          ? {
              id: va.id,
              name: va.name?.full ?? "Unknown",
              image: va.image?.large || va.image?.medium || "",
              language: va.languageV2 ?? "Japanese",
            }
          : null,
      };
    });

  const recommendations: Anime[] = (media.recommendations?.nodes ?? [])
    .map((n) => n.mediaRecommendation)
    .filter((m): m is AniListMedia => Boolean(m) && !m?.isAdult)
    .map(mapAniListToAnime);

  return {
    ...base,
    characters,
    recommendations,
  };
}

export async function getAnimeDetail(id: string): Promise<AnimeDetail | null> {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        ${DETAIL_MEDIA_FIELDS}
      }
    }
  `;

  const data = await queryAniList<{ Media: AniListDetailMedia | null }>(
    query,
    { id: numericId },
    3600
  );

  if (data?.Media) {
    return mapAniListDetail(data.Media);
  }

  // Fallback for legacy MAL IDs
  const malQuery = `
    query ($idMal: Int) {
      Media(idMal: $idMal, type: ANIME) {
        ${DETAIL_MEDIA_FIELDS}
      }
    }
  `;
  const malData = await queryAniList<{ Media: AniListDetailMedia | null }>(
    malQuery,
    { idMal: numericId },
    3600
  );

  return malData?.Media ? mapAniListDetail(malData.Media) : null;
}

export async function getWeeklyAiringSchedule(): Promise<AiringScheduleItem[]> {
  const nowSec = Math.floor(Date.now() / 1000);
  // Window: past 1 day to next 6 days so all 7 weekdays are populated
  const startSec = nowSec - 86400;
  const endSec = nowSec + 6 * 86400;

  const query = `
    query ($start: Int, $end: Int) {
      Page(page: 1, perPage: 50) {
        airingSchedules(
          airingAt_greater: $start
          airingAt_lesser: $end
          sort: [TIME]
        ) {
          id
          airingAt
          episode
          media {
            ${MEDIA_FIELDS}
          }
        }
      }
    }
  `;

  type ScheduleResp = {
    Page: {
      airingSchedules: Array<{
        id: number;
        airingAt: number;
        episode: number;
        media?: AniListMedia | null;
      }>;
    };
  };

  const data = await queryAniList<ScheduleResp>(
    query,
    { start: startSec, end: endSec },
    900
  );

  return (data?.Page?.airingSchedules ?? [])
    .filter((item) => Boolean(item.media) && !item.media?.isAdult)
    .map((item) => ({
      id: item.id,
      airingAt: item.airingAt,
      episode: item.episode,
      anime: mapAniListToAnime(item.media!),
    }));
}

export async function getDirectoryCharacters(
  search?: string,
  page = 1
): Promise<CharactersResult> {
  const safePage = Math.max(1, page);
  const query = `
    query ($page: Int, $search: String) {
      Page(page: $page, perPage: 24) {
        pageInfo {
          currentPage
          lastPage
          hasNextPage
        }
        characters(search: $search, sort: [FAVOURITES_DESC]) {
          id
          name {
            full
            native
          }
          image {
            large
            medium
          }
          favourites
          media(type: ANIME, sort: [POPULARITY_DESC], perPage: 1) {
            nodes {
              id
              isAdult
              title {
                romaji
                english
              }
            }
          }
        }
      }
    }
  `;

  type CharResp = {
    Page: {
      pageInfo: {
        currentPage: number;
        lastPage: number;
        hasNextPage: boolean;
      };
      characters: Array<{
        id: number;
        name?: { full?: string | null; native?: string | null } | null;
        image?: { large?: string | null; medium?: string | null } | null;
        favourites?: number | null;
        media?: {
          nodes?: Array<{
            id: number;
            isAdult?: boolean | null;
            title?: { romaji?: string | null; english?: string | null } | null;
          }> | null;
        } | null;
      }>;
    };
  };

  const data = await queryAniList<CharResp>(
    query,
    { page: safePage, search: search?.trim() || undefined },
    1800
  );

  if (!data?.Page) {
    return {
      items: [],
      pageInfo: { currentPage: safePage, lastPage: 1, hasNextPage: false },
    };
  }

  const items: DirectoryCharacter[] = data.Page.characters.map((c) => {
    const media = c.media?.nodes?.find((m) => !m.isAdult);
    return {
      id: c.id,
      name: c.name?.full ?? "Unknown",
      nativeName: c.name?.native ?? null,
      image: c.image?.large || c.image?.medium || "",
      favourites: c.favourites ?? 0,
      primaryAnime: media
        ? {
            id: media.id,
            title: media.title?.romaji || media.title?.english || "Anime",
            title_english: media.title?.english ?? null,
          }
        : null,
    };
  });

  return {
    items,
    pageInfo: {
      currentPage: data.Page.pageInfo.currentPage ?? safePage,
      lastPage: Math.max(1, data.Page.pageInfo.lastPage ?? 1),
      hasNextPage: Boolean(data.Page.pageInfo.hasNextPage),
    },
  };
}

export async function getRandomAnime(): Promise<Anime | null> {
  const randomPage = Math.floor(Math.random() * 25) + 1;
  const query = `
    query ($page: Int) {
      Page(page: $page, perPage: 10) {
        media(type: ANIME, isAdult: false, sort: [SCORE_DESC, POPULARITY_DESC]) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await queryAniList<{ Page: { media: AniListMedia[] } }>(
    query,
    { page: randomPage },
    0
  );

  const list = data?.Page?.media ?? [];
  if (list.length === 0) return null;
  const picked = list[Math.floor(Math.random() * list.length)];
  return mapAniListToAnime(picked);
}
