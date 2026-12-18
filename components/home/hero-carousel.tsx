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

export function HeroCarousel({ items }: HeroCarouselProps) {
  const { locale, t } = useLanguage();
  const { getItem, setStatus, toggleFavorite } = useWatchlist();
  const slides = items.slice(0, 5);
  const total = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [trailerAnime, setTrailerAnime] = useState<Anime | null>(null);

  const dragStartX = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const transitionTo = useCallback(
    (nextIndex: number) => {
      if (total <= 1 || nextIndex === activeIndex) return;
      setExitingIndex(activeIndex);
      setActiveIndex(nextIndex);

      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
      exitTimerRef.current = window.setTimeout(() => {
        setExitingIndex(null);
      }, 860);
    },
    [activeIndex, total]
  );

  const goNext = useCallback(() => {
    if (total <= 1) return;
    transitionTo((activeIndex + 1) % total);
  }, [activeIndex, total, transitionTo]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    transitionTo((activeIndex - 1 + total) % total);
  }, [activeIndex, total, transitionTo]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Auto-play every 6.5s (pauses on hover, trailer modal open, or reduced motion)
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

  const handleToggleFav = (anime: Anime) => {
    toggleFavorite(toWatchInput(anime));
  };

  const handleMarkWatching = (anime: Anime) => {
    setStatus(toWatchInput(anime), "watching");
  };

  return (
    <section
      aria-label="Featured anime showcase"
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top-right Pagination Dots */}
      <div className="mb-2.5 hidden items-center justify-end gap-1.5 pr-1 xl:flex">
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={slide.mal_id}
              type="button"
              onClick={() => transitionTo(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                isCurrent
                  ? "w-5 bg-[var(--text-primary)]"
                  : "w-1.5 bg-[var(--text-muted)]/50 hover:bg-[var(--text-secondary)]"
              }`}
            />
          );
        })}
      </div>

      {/* True Overlapping Stacked Deck Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        className="group/deck relative isolate z-0 h-[350px] w-full overflow-x-clip overflow-y-visible select-none sm:h-[390px]"
      >
        {slides.map((slide, idx) => {
          const slot = (idx - activeIndex + total) % total;
          const isCurrent = slot === 0;
          const isStack1 = slot === 1;
          const isStack2 = slot === 2;
          const isExiting = idx === exitingIndex && !isCurrent;

          const displayTitle =
            locale === "en" && slide.title_english
              ? slide.title_english
              : slide.title;
          const studioName = slide.studios?.[0]?.name;
          const durationLabel = shortDuration(slide.duration);
          const embedUrl = getYoutubeEmbedUrl(slide);
          const tracked = getItem(slide.mal_id);
          const slideIsFav = tracked?.isFavorite ?? false;

          // True overlapping stacked deck (pure GPU transform + opacity ONLY — zero filter repaint):
          let stackClasses =
            "pointer-events-none z-0 opacity-0 xl:translate-x-[210px] xl:scale-[0.72]";

          if (isCurrent) {
            stackClasses =
              "z-30 opacity-100 translate-x-0 scale-100 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)]";
          } else if (isExiting) {
            stackClasses =
              "pointer-events-none z-5 opacity-0 xl:translate-x-[185px] xl:scale-[0.74] -translate-x-6 scale-[0.94]";
          } else if (isStack1) {
            stackClasses =
              "hidden xl:flex z-20 opacity-100 translate-x-[96px] scale-[0.88] cursor-pointer hover:translate-x-[84px] hover:scale-[0.905] dark:shadow-[0_10px_28px_rgba(0,0,0,0.38)]";
          } else if (isStack2) {
            stackClasses =
              "hidden xl:flex z-10 opacity-90 translate-x-[176px] scale-[0.76] cursor-pointer hover:translate-x-[166px] hover:scale-[0.785] dark:shadow-[0_8px_20px_rgba(0,0,0,0.3)]";
          }

          return (
            <div
              key={slide.mal_id}
              role={!isCurrent ? "button" : undefined}
              tabIndex={isStack1 || isStack2 ? 0 : -1}
              aria-label={!isCurrent ? `Switch to ${displayTitle}` : undefined}
              onClick={!isCurrent ? () => transitionTo(idx) : undefined}
              onKeyDown={
                !isCurrent
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        transitionTo(idx);
                      }
                    }
                  : undefined
              }
              className={`group/card absolute left-0 top-0 flex h-full w-full origin-right flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 dark:border-white/10 bg-[#141d21] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform xl:w-[calc(100%-176px)] ${stackClasses}`}
            >
              {/* Same HD widescreen backdrop for seamless zero-flicker glide */}
              <Image
                src={getBackdropUrl(slide)}
                alt={displayTitle}
                fill
                priority={idx === 0}
                sizes="(max-width: 1280px) 100vw, 76vw"
                className="object-cover"
              />

              {/* GPU-composited depth veil for background stack cards (replaces expensive CSS filter) */}
              <div
                className={`pointer-events-none absolute inset-0 bg-[#0b1013] transition-opacity duration-500 ${
                  isCurrent
                    ? "opacity-0"
                    : isStack1
                      ? "opacity-25 group-hover/card:opacity-10"
                      : "opacity-45 group-hover/card:opacity-25"
                }`}
                aria-hidden="true"
              />

              {/* Editorial scrim */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1013]/92 via-[#0b1013]/35 to-[#0b1013]/25"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1013]/65 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Active Front Card UI (cleanly hidden on peeking cards behind it) */}
              <div
                className={`relative z-10 flex h-full flex-col justify-between p-5 transition-all duration-500 sm:p-7 ${
                  isCurrent
                    ? "translate-y-0 opacity-100 delay-100"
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
                  <div className="flex min-w-0 items-center gap-4">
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
                        className="block truncate font-display text-2xl font-bold tracking-tight text-white hover:underline sm:text-[28px]"
                      >
                        {displayTitle}
                      </Link>
                      <p className="mt-0.5 truncate text-[13px] font-medium text-white/80">
                        {embedUrl ? t.home.playTrailer : t.home.viewDetails}
                        {studioName ? `  •  ${studioName}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    {tracked?.status === "watching" ? (
                      <Link
                        href="/watchlist"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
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
                          handleMarkWatching(slide);
                        }}
                        className="inline-flex h-[42px] cursor-pointer items-center rounded-full border border-white/20 bg-white/15 px-4 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                      >
                        {t.home.addToWatchlist}
                      </button>
                    )}
                    <button
                      type="button"
                      tabIndex={isCurrent ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFav(slide);
                      }}
                      aria-label={
                        slideIsFav
                          ? t.home.inWatchlist
                          : t.home.addToWatchlist
                      }
                      className={`flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                        slideIsFav
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                          : "border-white/20 bg-[#0e1518]/60 text-white hover:bg-white/20"
                      }`}
                    >
                      {slideIsFav ? (
                        <HeartFillIcon size={18} />
                      ) : (
                        <HeartOutlineIcon size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* Mobile/Tablet Pagination Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5 xl:hidden">
        {slides.map((slide, idx) => (
          <button
            key={slide.mal_id}
            type="button"
            onClick={() => transitionTo(idx)}
            aria-label={`Slide ${idx + 1}: ${slide.title}`}
            className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? "w-5 bg-[var(--text-primary)]"
                : "w-1.5 bg-[var(--text-muted)]/50"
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
