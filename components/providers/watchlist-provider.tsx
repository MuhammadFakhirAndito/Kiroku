"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  clearAnimeHistory,
  getHistorySnapshot,
  getServerHistorySnapshot,
  getServerWatchlistSnapshot,
  getWatchlistSnapshot,
  recordAnimeHistory,
  removeWatchlistItem,
  setAnimeWatchStatus,
  subscribeWatchlistStore,
  toggleAnimeFavorite,
  updateEpisodeProgress,
} from "@/lib/watchlist";
import type {
  HistoryItem,
  WatchlistAnimeInput,
  WatchlistItem,
  WatchStatus,
} from "@/types/watchlist";

export function useWatchlist() {
  const items = useSyncExternalStore(
    subscribeWatchlistStore,
    getWatchlistSnapshot,
    getServerWatchlistSnapshot
  );

  const byId = useMemo(() => {
    const map = new Map<number, WatchlistItem>();
    for (const item of items) {
      map.set(item.mal_id, item);
    }
    return map;
  }, [items]);

  const watchingItems = useMemo(
    () =>
      items
        .filter((item) => item.status === "watching")
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [items]
  );

  const getItem = useCallback(
    (malId: number): WatchlistItem | undefined => byId.get(malId),
    [byId]
  );

  const setStatus = useCallback(
    (anime: WatchlistAnimeInput, status: WatchStatus) => {
      setAnimeWatchStatus(anime, status);
    },
    []
  );

  const toggleFavorite = useCallback((anime: WatchlistAnimeInput) => {
    toggleAnimeFavorite(anime);
  }, []);

  const stepEpisode = useCallback((malId: number, delta: number) => {
    updateEpisodeProgress(malId, delta);
  }, []);

  const removeItem = useCallback((malId: number) => {
    removeWatchlistItem(malId);
  }, []);

  return {
    items,
    watchingItems,
    getItem,
    setStatus,
    toggleFavorite,
    stepEpisode,
    removeItem,
  };
}

export function useWatchHistory() {
  const history: HistoryItem[] = useSyncExternalStore(
    subscribeWatchlistStore,
    getHistorySnapshot,
    getServerHistorySnapshot
  );

  const recordVisit = useCallback((anime: WatchlistAnimeInput) => {
    recordAnimeHistory(anime);
  }, []);

  const clearHistory = useCallback(() => {
    clearAnimeHistory();
  }, []);

  return {
    history,
    recordVisit,
    clearHistory,
  };
}
