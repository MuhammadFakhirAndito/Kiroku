"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Anime } from "@/services/anime";
import { useLanguage } from "@/components/providers/app-providers";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  HeartFillIcon,
  HeartOutlineIcon,
  PlayFillIcon,
  StarFillIcon,
} from "@/components/icons/kiroku-icons";
import { isFavorite, toggleFavorite } from "@/lib/favorites";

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
  const slides = items.slice(0, 5);
  const total = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [trailerAnime, setTrailerAnime] = useState<Anime | null>(null);
  const [favVersion, setFavVersion] = useState(0);

  const dragStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Smooth auto-play (pauses on hover, trailer modal open, or reduced motion)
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

  const next1 = total > 1 ? slides[(activeIndex + 1) % total] : null;
  const next2 = total > 2 ? slides[(activeIndex + 2) % total] : null;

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

  const handleToggleFav = (anime: Anime) => {
    toggleFavorite({
      mal_id: anime.mal_id,
      title: anime.title,
      image: getPosterUrl(anime),
      score: anime.score ?? 0,
    });
    setFavVersion((v) => v + 1);
  };

  return (
    <section
      aria-label="Featured anime showcase"
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-stretch gap-4">
        {/* Primary Animated Sliding Hero Viewport */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
          }}
          className="group relative min-h-[340px] flex-1 overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[#141d21] select-none sm:min-h-[385px]"
        >
          {/* GPU-Accelerated Horizontal Slide Track */}
          <div
            className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              const displayTitle =
                locale === "en" && slide.title_english
                  ? slide.title_english
                  : slide.title;
              const studioName = slide.studios?.[0]?.name;
              const durationLabel = shortDuration(slide.duration);
              const embedUrl = getYoutubeEmbedUrl(slide);
              const slideIsFav =
                favVersion >= 0 && typeof window !== "undefined"
                  ? isFavorite(slide.mal_id)
                  : false;

              return (
                <div
                  key={slide.mal_id}
                  aria-hidden={!isCurrent}
                  className="relative flex min-h-[340px] w-full shrink-0 flex-col justify-between p-5 sm:min-h-[385px] sm:p-7"
                >
                  <Image
                    src={getBackdropUrl(slide)}
                    alt={displayTitle}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1280px) 100vw, 72vw"
                    className={`object-cover transition-transform duration-1000 ease-out ${
                      isCurrent ? "scale-100" : "scale-105"
                    }`}
                  />

                  {/* Calibrated editorial scrim */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1013]/95 via-[#0b1013]/45 to-[#0b1013]/30"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1013]/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top Glass Metadata Pills */}
                  <div
                    className={`relative z-10 flex flex-wrap items-center gap-2 transition-all duration-500 ${
                      isCurrent
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-1 opacity-0"
                    }`}
                  >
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

                  {/* Bottom Content Row */}
                  <div
                    className={`relative z-10 mt-10 flex flex-col justify-between gap-4 transition-all duration-500 delay-75 sm:flex-row sm:items-end ${
                      isCurrent
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {embedUrl ? (
                        <button
                          type="button"
                          tabIndex={isCurrent ? 0 : -1}
                          onClick={() => setTrailerAnime(slide)}
                          aria-label={`${t.home.playTrailer}: ${displayTitle}`}
                          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0e1518] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <PlayFillIcon size={18} className="translate-x-0.5" />
                        </button>
                      ) : (
                        <Link
                          href={`/anime/${slide.mal_id}`}
                          tabIndex={isCurrent ? 0 : -1}
                          aria-label={`${t.home.viewDetails}: ${displayTitle}`}
                          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0e1518] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-white"
                        >
                          <PlayFillIcon size={18} className="translate-x-0.5" />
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
                      <Link
                        href={`/anime/${slide.mal_id}`}
                        tabIndex={isCurrent ? 0 : -1}
                        className="inline-flex h-[42px] cursor-pointer items-center rounded-full border border-white/20 bg-white/15 px-4 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                      >
                        {t.home.viewDetails}
                      </Link>
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={() => handleToggleFav(slide)}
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
              );
            })}
          </div>

          {/* Subtle Prev / Next Overlay Arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="absolute left-3.5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0e1518]/55 text-white opacity-0 backdrop-blur-md transition-all duration-200 hover:bg-[#0e1518]/85 group-hover:opacity-100 focus-visible:opacity-100"
              >
                <ChevronLeftIcon size={18} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="absolute right-3.5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0e1518]/55 text-white opacity-0 backdrop-blur-md transition-all duration-200 hover:bg-[#0e1518]/85 group-hover:opacity-100 focus-visible:opacity-100"
              >
                <ChevronRightIcon size={18} />
              </button>
            </>
          )}
        </div>

        {/* Right Stacked Peek Slides + Pagination Dots (XL Desktop) */}
        <div className="hidden shrink-0 flex-col justify-between gap-3.5 xl:flex">
          <div className="flex items-center justify-end gap-1.5 pr-1 pt-0.5">
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.mal_id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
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

          <div className="flex flex-1 items-center gap-3.5">
            {next1 && (
              <button
                key={`peek1-${next1.mal_id}`}
                type="button"
                onClick={goNext}
                className="group relative h-[342px] w-[142px] cursor-pointer overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[#141d21] text-left transition-all duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Image
                  src={getPosterUrl(next1)}
                  alt={next1.title}
                  fill
                  sizes="150px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="line-clamp-2 font-display text-xs font-bold leading-snug text-white">
                    {next1.title}
                  </p>
                </div>
              </button>
            )}

            {next2 && (
              <button
                key={`peek2-${next2.mal_id}`}
                type="button"
                onClick={() => setActiveIndex((activeIndex + 2) % total)}
                aria-label={`Next: ${next2.title}`}
                className="group relative h-[298px] w-[78px] cursor-pointer overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[#141d21] transition-all duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Image
                  src={getPosterUrl(next2)}
                  alt={next2.title}
                  fill
                  sizes="84px"
                  className="object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/25" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Pagination Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5 xl:hidden">
        {slides.map((slide, idx) => (
          <button
            key={slide.mal_id}
            type="button"
            onClick={() => setActiveIndex(idx)}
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
