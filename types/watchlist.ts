export type WatchStatus =
  | "watching"
  | "completed"
  | "plan_to_watch"
  | "dropped";

export type WatchlistAnimeInput = {
  mal_id: number;
  title: string;
  title_english?: string | null;
  image: string;
  bannerImage?: string | null;
  score: number | null;
  episodes?: number | null;
  year?: number | null;
  type?: string | null;
};

export type WatchlistItem = WatchlistAnimeInput & {
  status: WatchStatus;
  progress: number;
  isFavorite: boolean;
  updatedAt: number;
};

export type HistoryItem = {
  mal_id: number;
  title: string;
  title_english?: string | null;
  image: string;
  score: number | null;
  year?: number | null;
  type?: string | null;
  visitedAt: number;
};
