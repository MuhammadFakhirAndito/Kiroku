"use client";

import { useEffect } from "react";
import { recordAnimeHistory } from "@/lib/watchlist";
import type { WatchlistAnimeInput } from "@/types/watchlist";

export function HistoryRecorder({ anime }: { anime: WatchlistAnimeInput }) {
  useEffect(() => {
    recordAnimeHistory(anime);
  }, [anime]);

  return null;
}
