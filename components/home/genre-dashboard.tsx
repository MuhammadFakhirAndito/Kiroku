"use client";

import React, { useRef, useState } from "react";
import { DASHBOARD_GENRES, type Anime } from "@/services/anime";
import { AnimeCardV2 } from "@/components/anime/anime-card-v2";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/icons/kiroku-icons";
import { useLanguage } from "@/components/providers/app-providers";

type GenreDashboardProps = {
  initialTrending: Anime[];
};

export function GenreDashboard({ initialTrending }: GenreDashboardProps) {
  const { t } = useLanguage();
  const [selectedGenreId, setSelectedGenreId] = useState<number>(0);
  const [items, setItems] = useState<Anime[]>(initialTrending);
  const [loading, setLoading] = useState(false);
  const cacheRef = useRef<Map<number, Anime[]>>(
    new Map([[0, initialTrending]])
  );
  const pillsRef = useRef<HTMLDivElement | null>(null);

  const handleSelectGenre = async (genreId: number) => {
    setSelectedGenreId(genreId);

    const cached = cacheRef.current.get(genreId);
    if (cached) {
      setItems(cached);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/anime?genre=${genreId}&limit=15`);
      if (res.ok) {
        const json = await res.json();
        const fetched: Anime[] = Array.isArray(json.data) ? json.data : [];
        cacheRef.current.set(genreId, fetched);
        setItems(fetched);
      }
    } catch (error) {
      console.error("Failed to filter by genre:", error);
    } finally {
      setLoading(false);
    }
  };

  const scrollPills = (direction: "left" | "right") => {
    if (!pillsRef.current) return;
    const offset = direction === "left" ? -260 : 260;
    pillsRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section aria-label="Interactive genre catalog" className="space-y-5">
      {/* Interactive Genre Filter Strip + Carousel Arrows */}
      <div className="flex items-center justify-between gap-3">
        <div
          ref={pillsRef}
          className="no-scrollbar flex flex-1 items-center gap-2.5 overflow-x-auto py-0.5"
        >
          {DASHBOARD_GENRES.map((genre) => {
            const active = selectedGenreId === genre.id;
            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => handleSelectGenre(genre.id)}
                className={`shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? "bg-[var(--pill-active-bg)] font-semibold text-[var(--pill-active-fg)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {genre.id === 0 ? t.home.trending : genre.name}
              </button>
            );
          })}
        </div>

        {/* < > Scroll Controls */}
        <div className="hidden sm:flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scrollPills("left")}
            aria-label="Scroll genres left"
            className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ChevronLeftIcon size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollPills("right")}
            aria-label="Scroll genres right"
            className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)]"
          >
            <ChevronRightIcon size={18} />
          </button>
        </div>
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="space-y-2.5">
              <div className="aspect-[3/4] w-full animate-pulse rounded-[18px] bg-[var(--bg-surface-muted)]" />
              <div className="h-4 w-4/5 animate-pulse rounded-md bg-[var(--bg-surface-muted)]" />
              <div className="h-3 w-1/2 animate-pulse rounded-md bg-[var(--bg-surface-muted)]" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && items.length === 0 && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {t.home.noData}
        </div>
      )}

      {/* 5-Column Clean Portrait Anime Grid */}
      {!loading && items.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {items.slice(0, 15).map((anime) => (
            <AnimeCardV2 key={anime.mal_id} anime={anime} />
          ))}
        </div>
      )}
    </section>
  );
}
