"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Anime } from "@/services/anime";
import {
  HeartFillIcon,
  HeartOutlineIcon,
  StarFillIcon,
} from "@/components/icons/kiroku-icons";
import { useLanguage } from "@/components/providers/app-providers";
import { useWatchlist } from "@/components/providers/watchlist-provider";

type AnimeCardV2Props = {
  anime: Anime;
};

export function AnimeCardV2({ anime }: AnimeCardV2Props) {
  const { locale, t } = useLanguage();
  const { getItem, toggleFavorite } = useWatchlist();
  const [imgError, setImgError] = useState(false);

  const poster =
    anime.images.webp?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url;

  const displayTitle =
    locale === "en" && anime.title_english ? anime.title_english : anime.title;

  const tracked = getItem(anime.mal_id);
  const isFav = tracked?.isFavorite ?? false;

  const progressPct =
    tracked && tracked.progress > 0 && anime.episodes && anime.episodes > 0
      ? Math.min(100, Math.round((tracked.progress / anime.episodes) * 100))
      : null;

  const handleToggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      mal_id: anime.mal_id,
      title: anime.title,
      title_english: anime.title_english ?? null,
      image: poster,
      bannerImage: anime.bannerImage ?? null,
      score: anime.score ?? null,
      episodes: anime.episodes ?? null,
      year: anime.year ?? null,
      type: anime.type ?? null,
    });
  };

  return (
    <Link
      href={`/anime/${anime.mal_id}`}
      className="group flex flex-col gap-2.5 rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      {/* Portrait Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {!imgError && poster ? (
          <Image
            src={poster}
            alt={displayTitle}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-surface-muted)] p-4 text-center">
            <span className="font-display text-3xl font-bold text-[var(--text-muted)]/40">
              記
            </span>
            <span className="mt-2 line-clamp-3 text-xs font-medium text-[var(--text-muted)]">
              {displayTitle}
            </span>
          </div>
        )}

        {/* Subtle bottom scrim on hover */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* Tracked Status Badge (top-left) */}
        {tracked && (
          <span
            className="absolute left-2.5 top-2.5 z-10 rounded-lg px-2 py-1 text-[10px] font-semibold backdrop-blur-md"
            style={{
              backgroundColor:
                tracked.status === "watching"
                  ? "rgba(225, 29, 72, 0.9)"
                  : tracked.status === "completed"
                    ? "rgba(4, 120, 87, 0.9)"
                    : tracked.status === "plan_to_watch"
                      ? "rgba(29, 78, 216, 0.9)"
                      : "rgba(75, 85, 99, 0.9)",
              color: "#ffffff",
            }}
          >
            {t.status[tracked.status]}
          </span>
        )}

        {/* Quick Favorite Button */}
        <button
          type="button"
          onClick={handleToggleFav}
          aria-label={`Toggle favorite ${displayTitle}`}
          className={`absolute right-2.5 top-2.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
            isFav
              ? "bg-[var(--accent)] text-white opacity-100"
              : "bg-[#0e1518]/65 text-white/90 opacity-100 hover:bg-[#0e1518]/90 sm:opacity-0 sm:group-hover:opacity-100"
          }`}
        >
          {isFav ? <HeartFillIcon size={16} /> : <HeartOutlineIcon size={16} />}
        </button>

        {/* Sleek Episode Progress Bar */}
        {progressPct !== null && (
          <div className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-black/40">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                backgroundColor:
                  tracked?.status === "completed" ? "#10b981" : "var(--accent)",
              }}
            />
          </div>
        )}
      </div>

      {/* Crisp Title + Year • Star Score */}
      <div className="min-w-0 px-0.5">
        <h3 className="truncate font-display text-[14px] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
          {displayTitle}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 font-mono text-[12px] tabular-nums">
          <span className="text-[var(--text-muted)]">
            {anime.year ?? anime.type ?? "TV"}
          </span>
          {typeof anime.score === "number" && (
            <>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--star-color)]">
                <StarFillIcon size={13} />
                <span>{anime.score.toFixed(2)}</span>
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
