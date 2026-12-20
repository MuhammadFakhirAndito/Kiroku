"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Anime } from "@/services/anime";
import { useLanguage } from "@/components/providers/app-providers";
import {
  CloseIcon,
  HeartFillIcon,
  HeartOutlineIcon,
  PlayFillIcon,
  StarFillIcon,
} from "@/components/icons/kiroku-icons";
import { useWatchlist } from "@/components/providers/watchlist-provider";

type HeroCarouselProps = {
  items: Anime[];
};

function getBackdropUrl(anime: Anime): string {
  return (
    anime.bannerImage ||
    anime.trailer?.images?.maximum_image_url ||
    anime.trailer?.images?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url
  );
}

function getPosterUrl(anime: Anime): string {
  return (
    anime.images.webp?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url
  );
}

function getYoutubeEmbedUrl(anime: Anime): string | null {
  if (anime.trailer?.youtube_id) {
    return `https://www.youtube.com/embed/${anime.trailer.youtube_id}?autoplay=1&rel=0`;
  }
  if (anime.trailer?.embed_url) {
    return anime.trailer.embed_url;
  }
  return null;
}

function shortDuration(duration?: string | null): string | null {
  if (!duration) return null;
  const match = duration.match(/(\d+)\s*min/i);
  return match ? `${match[1]} min/ep` : duration.replace(" per ep", "/ep");
}

function getCoverflowStyle(offset: number): React.CSSProperties {
  if (offset === 0) {
    return {
      transform: "translate3d(-50%, -50%, 0px) scale(1) rotateY(0deg)",
      zIndex: 30,
      opacity: 1,
    };
  }
  if (offset === -1) {
    return {
      transform:
        "translate3d(calc(-50% - 36%), -50%, -120px) scale(0.86) rotateY(16deg)",
      zIndex: 20,
      opacity: 0.95,
    };
  }
  if (offset === 1) {
    return {
      transform:
        "translate3d(calc(-50% + 36%), -50%, -120px) scale(0.86) rotateY(-16deg)",
      zIndex: 20,
      opacity: 0.95,
    };
  }
  if (offset === -2) {
    return {
      transform:
        "translate3d(calc(-50% - 62%), -50%, -240px) scale(0.73) rotateY(24deg)",
      zIndex: 10,
      opacity: 0.72,
    };
  }
  if (offset === 2) {
    return {
      transform:
        "translate3d(calc(-50% + 62%), -50%, -240px) scale(0.73) rotateY(-24deg)",
      zIndex: 10,
      opacity: 0.72,
    };
  }
  return {
    transform: "translate3d(-50%, -50%, -320px) scale(0.65)",
    zIndex: 0,
    opacity: 0,
  };
}

export function HeroCarousel({ items }: HeroCarouselProps) {
  const { locale, t } = useLanguage();
  const { getItem, setStatus, toggleFavorite } = useWatchlist();
  const slides = items.slice(0, 5);
  const total = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [trailerAnime, setTrailerAnime] = useState<Anime | null>(null);

  const dragStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Smooth auto-play every 6.5s (pauses on hover, trailer modal open, or reduced motion)
  useEffect(() => {
    if (total <= 1 || isPaused || trailerAnime) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(goNext, 6500);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, total, trailerAnime]);

  // Close trailer modal on Escape
  useEffect(() => {
    if (!trailerAnime) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTrailerAnime(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [trailerAnime]);

  if (total === 0) {
    return null;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const toWatchInput = (anime: Anime) => ({
    mal_id: anime.mal_id,
    title: anime.title,
    title_english: anime.title_english ?? null,
    image: getPosterUrl(anime),
    bannerImage: getBackdropUrl(anime),
    score: anime.score ?? null,
    episodes: anime.episodes ?? null,
    year: anime.year ?? null,
    type: anime.type ?? null,
  });

  return (
    <section
      aria-label="Featured anime coverflow showcase"
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 3D Symmetric Coverflow Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        style={{ perspective: "1400px" }}
        className="relative isolate z-0 h-[335px] w-full overflow-x-clip overflow-y-visible select-none sm:h-[375px]"
      >
        {slides.map((slide, idx) => {
          let offset = idx - activeIndex;
          if (offset > Math.floor(total / 2)) offset -= total;
          if (offset < -Math.floor(total / 2)) offset += total;

          const isCurrent = offset === 0;
          const isNear = Math.abs(offset) === 1;
          const isFar = Math.abs(offset) === 2;

          const displayTitle =
            locale === "en" && slide.title_english
              ? slide.title_english
              : slide.title;
          const studioName = slide.studios?.[0]?.name;
          const durationLabel = shortDuration(slide.duration);
          const embedUrl = getYoutubeEmbedUrl(slide);
          const tracked = getItem(slide.mal_id);
          const slideIsFav = tracked?.isFavorite ?? false;

          const coverflowStyle = getCoverflowStyle(offset);

          return (
            <div
              key={slide.mal_id}
              role={!isCurrent ? "button" : undefined}
              tabIndex={isNear || isFar ? 0 : -1}
              aria-label={!isCurrent ? `Switch to ${displayTitle}` : undefined}
              onClick={!isCurrent ? () => setActiveIndex(idx) : undefined}
              onKeyDown={
                !isCurrent
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }
                  : undefined
              }
              style={{
                ...coverflowStyle,
                transformStyle: "preserve-3d",
              }}
              className={`group/card absolute left-1/2 top-1/2 flex h-full w-[94%] flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-[#141d21] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform dark:border-white/10 sm:w-[78%] lg:w-[66%] xl:w-[58%] ${
                isCurrent
                  ? "dark:shadow-[0_18px_46px_rgba(0,0,0,0.55)]"
                  : isNear
                    ? "hidden cursor-pointer sm:flex"
                    : isFar
                      ? "hidden cursor-pointer xl:flex"
                      : "pointer-events-none"
              }`}
            >
              {/* HD Widescreen Artwork */}
              <Image
                src={getBackdropUrl(slide)}
                alt={displayTitle}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 95vw, 62vw"
                className="object-cover"
              />

              {/* GPU-composited depth veil on flanking cards */}
              <div
                className={`pointer-events-none absolute inset-0 bg-[#0b1013] transition-opacity duration-500 ${
                  isCurrent
                    ? "opacity-0"
                    : isNear
                      ? "opacity-30 group-hover/card:opacity-15"
                      : "opacity-55 group-hover/card:opacity-35"
                }`}
                aria-hidden="true"
              />

              {/* Editorial scrim */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1013]/92 via-[#0b1013]/35 to-[#0b1013]/25"
                aria-hidden="true"
              />

              {/* Active Center Card UI */}
              <div
                className={`relative z-10 flex h-full flex-col justify-between p-5 transition-all duration-500 sm:p-7 ${
                  isCurrent
                    ? "translate-y-0 opacity-100 delay-75"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                {/* Top Glass Metadata Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {durationLabel && (
                    <span className="rounded-full bg-white/15 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                      {durationLabel}
                    </span>
                  )}
                  {slide.genres?.slice(0, 2).map((genre) => (
                    <span
                      key={genre.mal_id}
                      className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md"
                    >
                      {genre.name}
                    </span>
                  ))}
                  {(slide.type || slide.year) && (
                    <span className="rounded-full bg-white/15 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                      {[slide.type, slide.year].filter(Boolean).join(" • ")}
                    </span>
                  )}
                  {typeof slide.score === "number" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0e1518]/75 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#fbbf24] backdrop-blur-md">
                      <StarFillIcon size={13} />
                      <span className="tabular-nums">
                        {slide.score.toFixed(2)}
                      </span>
                    </span>
                  )}
                </div>

                {/* Bottom Actions Row */}
                <div className="mt-auto flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div className="flex min-w-0 items-center gap-3.5">
                    {embedUrl ? (
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          setTrailerAnime(slide);
                        }}
                        aria-label={`${t.home.playTrailer}: ${displayTitle}`}
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0e1518] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <PlayFillIcon size={22} className="translate-x-[1px]" />
                      </button>
                    ) : (
                      <Link
                        href={`/anime/${slide.mal_id}`}
                        tabIndex={isCurrent ? 0 : -1}
                        aria-label={`${t.home.viewDetails}: ${displayTitle}`}
                        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0e1518] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-white"
                      >
                        <PlayFillIcon size={22} className="translate-x-[1px]" />
                      </Link>
                    )}

                    <div className="min-w-0">
                      <Link
                        href={`/anime/${slide.mal_id}`}
                        tabIndex={isCurrent ? 0 : -1}
                        className="block truncate font-display text-xl font-bold tracking-tight text-white hover:underline sm:text-[26px]"
                      >
                        {displayTitle}
                      </Link>
                      <p className="mt-0.5 truncate text-xs font-medium text-white/80 sm:text-[13px]">
                        {embedUrl ? t.home.playTrailer : t.home.viewDetails}
                        {studioName ? `  •  ${studioName}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {tracked?.status === "watching" ? (
                      <Link
                        href="/watchlist"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        <span>
                          {t.status.watching} • {t.common.ep} {tracked.progress}
                        </span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          setStatus(toWatchInput(slide), "watching");
                        }}
                        className="inline-flex h-10 cursor-pointer items-center rounded-full border border-white/20 bg-white/15 px-4 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                      >
                        {t.home.addToWatchlist}
                      </button>
                    )}

                    <button
                      type="button"
                      tabIndex={isCurrent ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(toWatchInput(slide));
                      }}
                      aria-label={
                        slideIsFav
                          ? t.home.inWatchlist
                          : t.home.addToWatchlist
                      }
                      className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                        slideIsFav
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                          : "border-white/20 bg-[#0e1518]/60 text-white hover:bg-white/20"
                      }`}
                    >
                      {slideIsFav ? (
                        <HeartFillIcon size={17} />
                      ) : (
                        <HeartOutlineIcon size={17} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Centered Pagination Dots */}
      <div className="mt-3.5 flex items-center justify-center gap-1.5">
        {slides.map((slide, idx) => (
          <button
            key={slide.mal_id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Slide ${idx + 1}: ${slide.title}`}
            className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? "w-6 bg-[var(--text-primary)]"
                : "w-1.5 bg-[var(--text-muted)]/50 hover:bg-[var(--text-secondary)]"
            }`}
          />
        ))}
      </div>

      {/* Inline YouTube Trailer Modal */}
      {trailerAnime && getYoutubeEmbedUrl(trailerAnime) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${trailerAnime.title} Trailer`}
          onClick={() => setTrailerAnime(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0e1518] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <p className="truncate font-display text-base font-semibold text-white">
                {trailerAnime.title}
              </p>
              <button
                type="button"
                onClick={() => setTrailerAnime(null)}
                aria-label="Close trailer"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <CloseIcon size={16} />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={getYoutubeEmbedUrl(trailerAnime) ?? undefined}
                title={`${trailerAnime.title} Official Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
