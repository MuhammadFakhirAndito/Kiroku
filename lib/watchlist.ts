import type {
  HistoryItem,
  WatchlistAnimeInput,
  WatchlistItem,
  WatchStatus,
} from "@/types/watchlist";

const WATCHLIST_KEY = "kiroku_watchlist";
const HISTORY_KEY = "kiroku_history";
const LEGACY_FAVORITES_KEY = "favorite-anime";
const STORE_EVENT = "kiroku-watchlist-change";
const MAX_HISTORY_ITEMS = 30;

const EMPTY_WATCHLIST: WatchlistItem[] = [];
const EMPTY_HISTORY: HistoryItem[] = [];

let cachedWatchlistRaw: string | null = null;
let cachedWatchlistParsed: WatchlistItem[] = EMPTY_WATCHLIST;

let cachedHistoryRaw: string | null = null;
let cachedHistoryParsed: HistoryItem[] = EMPTY_HISTORY;

let migratedLegacy = false;

function emitChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

export function subscribeWatchlistStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function migrateLegacyFavoritesIfNeeded() {
  if (migratedLegacy || typeof window === "undefined") return;
  migratedLegacy = true;

  try {
    const legacyRaw = localStorage.getItem(LEGACY_FAVORITES_KEY);
    if (!legacyRaw) return;

    const legacyItems = JSON.parse(legacyRaw) as Array<{
      mal_id: number;
      title: string;
      image: string;
      score?: number | null;
    }>;
    if (!Array.isArray(legacyItems) || legacyItems.length === 0) return;

    const currentRaw = localStorage.getItem(WATCHLIST_KEY);
    const current: WatchlistItem[] = currentRaw ? JSON.parse(currentRaw) : [];
    const existingIds = new Set(current.map((item) => item.mal_id));

    let changed = false;
    const merged = [...current];
    for (const fav of legacyItems) {
      if (!existingIds.has(fav.mal_id)) {
        merged.push({
          mal_id: fav.mal_id,
          title: fav.title,
          image: fav.image,
          score: typeof fav.score === "number" ? fav.score : null,
          status: "plan_to_watch",
          progress: 0,
          isFavorite: true,
          updatedAt: Date.now(),
        });
        changed = true;
      }
    }

    if (changed) {
      const nextRaw = JSON.stringify(merged);
      localStorage.setItem(WATCHLIST_KEY, nextRaw);
      cachedWatchlistRaw = nextRaw;
      cachedWatchlistParsed = merged;
    }
  } catch {
    // Ignore malformed legacy storage
  }
}

export function getWatchlistSnapshot(): WatchlistItem[] {
  if (typeof window === "undefined") return EMPTY_WATCHLIST;
  migrateLegacyFavoritesIfNeeded();
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    if (raw === cachedWatchlistRaw) {
      return cachedWatchlistParsed;
    }
    cachedWatchlistRaw = raw;
    if (!raw) {
      cachedWatchlistParsed = EMPTY_WATCHLIST;
      return cachedWatchlistParsed;
    }
    const parsed = JSON.parse(raw);
    cachedWatchlistParsed = Array.isArray(parsed) ? parsed : EMPTY_WATCHLIST;
    return cachedWatchlistParsed;
  } catch {
    return EMPTY_WATCHLIST;
  }
}

export function getServerWatchlistSnapshot(): WatchlistItem[] {
  return EMPTY_WATCHLIST;
}

export function getHistorySnapshot(): HistoryItem[] {
  if (typeof window === "undefined") return EMPTY_HISTORY;
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw === cachedHistoryRaw) {
      return cachedHistoryParsed;
    }
    cachedHistoryRaw = raw;
    if (!raw) {
      cachedHistoryParsed = EMPTY_HISTORY;
      return cachedHistoryParsed;
    }
    const parsed = JSON.parse(raw);
    cachedHistoryParsed = Array.isArray(parsed) ? parsed : EMPTY_HISTORY;
    return cachedHistoryParsed;
  } catch {
    return EMPTY_HISTORY;
  }
}

export function getServerHistorySnapshot(): HistoryItem[] {
  return EMPTY_HISTORY;
}

function saveWatchlist(items: WatchlistItem[]) {
  if (typeof window === "undefined") return;
  try {
    const nextRaw = JSON.stringify(items);
    localStorage.setItem(WATCHLIST_KEY, nextRaw);
    cachedWatchlistRaw = nextRaw;
    cachedWatchlistParsed = items;
    emitChange();
  } catch {
    // Ignore storage quota errors
  }
}

function saveHistory(items: HistoryItem[]) {
  if (typeof window === "undefined") return;
  try {
    const nextRaw = JSON.stringify(items);
    localStorage.setItem(HISTORY_KEY, nextRaw);
    cachedHistoryRaw = nextRaw;
    cachedHistoryParsed = items;
    emitChange();
  } catch {
    // Ignore storage quota errors
  }
}

export function setAnimeWatchStatus(
  anime: WatchlistAnimeInput,
  status: WatchStatus
) {
  const current = getWatchlistSnapshot();
  const existing = current.find((item) => item.mal_id === anime.mal_id);

  let nextProgress = existing?.progress ?? 0;
  if (status === "completed" && anime.episodes && anime.episodes > 0) {
    nextProgress = anime.episodes;
  } else if (status === "watching" && nextProgress === 0) {
    nextProgress = 1;
  }

  const nextItem: WatchlistItem = {
    ...anime,
    status,
    progress: nextProgress,
    isFavorite: existing?.isFavorite ?? false,
    updatedAt: Date.now(),
  };

  const filtered = current.filter((item) => item.mal_id !== anime.mal_id);
  saveWatchlist([nextItem, ...filtered]);
}

export function toggleAnimeFavorite(anime: WatchlistAnimeInput) {
  const current = getWatchlistSnapshot();
  const existing = current.find((item) => item.mal_id === anime.mal_id);

  if (existing) {
    const updated = current.map((item) =>
      item.mal_id === anime.mal_id
        ? {
            ...item,
            ...anime,
            isFavorite: !item.isFavorite,
            updatedAt: Date.now(),
          }
        : item
    );
    saveWatchlist(updated);
    return;
  }

  const created: WatchlistItem = {
    ...anime,
    status: "plan_to_watch",
    progress: 0,
    isFavorite: true,
    updatedAt: Date.now(),
  };
  saveWatchlist([created, ...current]);
}

export function updateEpisodeProgress(malId: number, delta: number) {
  const current = getWatchlistSnapshot();
  const target = current.find((item) => item.mal_id === malId);
  if (!target) return;

  const maxEps = target.episodes && target.episodes > 0 ? target.episodes : 9999;
  const nextProgress = Math.max(0, Math.min(maxEps, target.progress + delta));
  let nextStatus = target.status;

  if (target.episodes && target.episodes > 0 && nextProgress >= target.episodes) {
    nextStatus = "completed";
  } else if (nextProgress > 0 && target.status === "plan_to_watch") {
    nextStatus = "watching";
  }

  const updated = current.map((item) =>
    item.mal_id === malId
      ? {
          ...item,
          progress: nextProgress,
          status: nextStatus,
          updatedAt: Date.now(),
        }
      : item
  );
  saveWatchlist(updated);
}

export function removeWatchlistItem(malId: number) {
  const current = getWatchlistSnapshot();
  saveWatchlist(current.filter((item) => item.mal_id !== malId));
}

export function recordAnimeHistory(anime: WatchlistAnimeInput) {
  const current = getHistorySnapshot();
  const entry: HistoryItem = {
    mal_id: anime.mal_id,
    title: anime.title,
    title_english: anime.title_english ?? null,
    image: anime.image,
    score: anime.score,
    year: anime.year ?? null,
    type: anime.type ?? null,
    visitedAt: Date.now(),
  };
  const filtered = current.filter((item) => item.mal_id !== anime.mal_id);
  saveHistory([entry, ...filtered].slice(0, MAX_HISTORY_ITEMS));
}

export function clearAnimeHistory() {
  saveHistory([]);
}
