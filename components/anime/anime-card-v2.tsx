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
import { isFavorite, toggleFavorite } from "@/lib/favorites";
import { useLanguage } from "@/components/providers/app-providers";

type AnimeCardV2Props = {
  anime: Anime;
};

export function AnimeCardV2({ anime }: AnimeCardV2Props) {
  const { locale } = useLanguage();
  const [favVersion, setFavVersion] = useState(0);

  const poster =
    anime.images.webp?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url;

  const displayTitle =
    locale === "en" && anime.title_english ? anime.title_english : anime.title;

  const isFav =
    favVersion >= 0 && typeof window !== "undefined"
      ? isFavorite(anime.mal_id)
      : false;

  const handleToggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      mal_id: anime.mal_id,
      title: anime.title,
      image: poster,
      score: anime.score ?? 0,
    });
    setFavVersion((v) => v + 1);
  };

  return (
    <Link
      href={`/anime/${anime.mal_id}`}
      className="group flex flex-col gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-[18px]"
    >
      {/* Portrait Poster */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <Image
          src={poster}
          alt={displayTitle}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle bottom scrim on hover */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* Quick Favorite Button */}
        <button
          type="button"
          onClick={handleToggleFav}
          aria-label={`Toggle favorite ${displayTitle}`}
          className={`absolute right-2.5 top-2.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
            isFav
              ? "bg-[var(--accent)] text-white opacity-100"
              : "bg-[#0e1518]/65 text-white/90 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#0e1518]/90"
          }`}
        >
          {isFav ? <HeartFillIcon size={16} /> : <HeartOutlineIcon size={16} />}
        </button>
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
