"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { AnimeDetail } from "@/services/anime";
import type { WatchStatus } from "@/types/watchlist";
import { useLanguage } from "@/components/providers/app-providers";
import { useWatchlist } from "@/components/providers/watchlist-provider";
import { AnimeCardV2 } from "@/components/anime/anime-card-v2";
import { HistoryRecorder } from "@/components/anime/history-recorder";
import {
  ChevronLeftIcon,
  HeartFillIcon,
  HeartOutlineIcon,
  PlayFillIcon,
  StarFillIcon,
} from "@/components/icons/kiroku-icons";

const STATUS_OPTIONS: WatchStatus[] = [
  "watching",
  "completed",
  "plan_to_watch",
  "dropped",
];

export function AnimeDetailView({ anime }: { anime: AnimeDetail }) {
  const { locale, t } = useLanguage();
  const { getItem, setStatus, stepEpisode, toggleFavorite } = useWatchlist();
  const [playTrailer, setPlayTrailer] = useState(false);

  const poster =
    anime.images.webp?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url;
  const backdrop =
    anime.bannerImage ||
    anime.trailer?.images?.maximum_image_url ||
    poster;

  const displayTitle =
    locale === "en" && anime.title_english ? anime.title_english : anime.title;

  const watchInput = {
    mal_id: anime.mal_id,
    title: anime.title,
    title_english: anime.title_english ?? null,
    image: poster,
    bannerImage: backdrop,
    score: anime.score ?? null,
    episodes: anime.episodes ?? null,
    year: anime.year ?? null,
    type: anime.type ?? null,
  };

  const tracked = getItem(anime.mal_id);
  const isFav = tracked?.isFavorite ?? false;
  const totalEps = anime.episodes && anime.episodes > 0 ? anime.episodes : null;

  const embedUrl = anime.trailer?.youtube_id
    ? `https://www.youtube.com/embed/${anime.trailer.youtube_id}?autoplay=1&rel=0`
    : anime.trailer?.embed_url ?? null;

  const trailerThumb = anime.trailer?.youtube_id
    ? `https://img.youtube.com/vi/${anime.trailer.youtube_id}/maxresdefault.jpg`
    : backdrop;

  const infoRows: { label: string; value: string }[] = [
    {
      label: t.detail.studio,
      value: anime.studios?.map((s) => s.name).join(", ") || "—",
    },
    { label: t.detail.format, value: anime.type || "TV" },
    {
      label: t.detail.episodes,
      value: totalEps ? `${totalEps} ${t.common.eps}` : "?",
    },
    {
      label: t.detail.season,
      value:
        [anime.season, anime.year].filter(Boolean).join(" ") || "—",
    },
    { label: t.detail.status, value: anime.status || "—" },
    { label: t.detail.source, value: anime.source || "—" },
    { label: t.detail.duration, value: anime.duration || "—" },
    {
      label: t.detail.rank,
      value: anime.rank ? `#${anime.rank}` : "—",
    },
    {
      label: t.detail.popularity,
      value: anime.popularity ? `#${anime.popularity.toLocaleString()}` : "—",
    },
  ];

  return (
    <div className="space-y-7">
      <HistoryRecorder anime={watchInput} />

      {/* Back Link */}
      <div>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ChevronLeftIcon size={15} />
          <span>{t.detail.backToCatalog}</span>
        </Link>
      </div>

      {/* Cinematic Detail Hero Banner */}
      <section className="relative overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[#141d21]">
        <Image
          src={backdrop}
          alt={displayTitle}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1013]/95 via-[#0b1013]/82 to-[#0b1013]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-end">
          {/* Poster */}
          <div className="relative h-[268px] w-[190px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0e1518] shadow-xl">
            <Image
              src={poster}
              alt={displayTitle}
              fill
              priority
              sizes="200px"
              className="object-cover"
            />
          </div>

          {/* Info & Interactive Watchlist Controls */}
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {typeof anime.score === "number" && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fbbf24]/20 px-2.5 py-1 font-mono text-xs font-bold text-[#fbbf24] tabular-nums">
                  <StarFillIcon size={13} />
                  <span>{anime.score.toFixed(2)}</span>
                </span>
              )}
              {anime.rank && (
                <span className="rounded-lg bg-white/12 px-2.5 py-1 font-mono text-xs font-semibold text-white tabular-nums">
                  {t.detail.rank.toUpperCase()} #{String(anime.rank).padStart(2, "0")}
                </span>
              )}
              {anime.genres?.slice(0, 4).map((genre) => (
                <Link
                  key={genre.mal_id}
                  href={`/explore?genre=${encodeURIComponent(genre.name)}`}
                  className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 transition-colors hover:bg-white/20"
                >
                  {genre.name}
                </Link>
              ))}
            </div>

            {/* Titles */}
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {displayTitle}
              </h1>
              {anime.title_japanese && (
                <p className="mt-1 text-sm text-white/65">
                  {anime.title_japanese}
                </p>
              )}
            </div>

            {/* Interactive Watchlist Controls Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {tracked ? (
                <select
                  aria-label="Watch status"
                  value={tracked.status}
                  onChange={(e) =>
                    setStatus(watchInput, e.target.value as WatchStatus)
                  }
                  className="h-10 cursor-pointer rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white outline-none transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option
                      key={st}
                      value={st}
                      className="bg-[#141d21] text-white"
                    >
                      {t.status[st]}
                    </option>
                  ))}
                </select>
              ) : (
                <button
                  type="button"
                  onClick={() => setStatus(watchInput, "watching")}
                  className="inline-flex h-10 cursor-pointer items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {t.detail.addToWatchlist}
                </button>
              )}

              {tracked && (
                <div className="inline-flex h-10 items-center gap-3 rounded-full border border-white/20 bg-[#0b1013]/70 px-3 font-mono text-xs text-white backdrop-blur-md tabular-nums">
                  <button
                    type="button"
                    onClick={() => stepEpisode(anime.mal_id, -1)}
                    disabled={tracked.progress <= 0}
                    aria-label="Decrease episode"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 disabled:opacity-35"
                  >
                    −
                  </button>
                  <span className="font-semibold">
                    {t.common.ep} {tracked.progress}
                    {totalEps ? ` / ${totalEps}` : ""}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepEpisode(anime.mal_id, 1)}
                    disabled={totalEps !== null && tracked.progress >= totalEps}
                    aria-label="Increase episode"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full font-bold text-[#fb7185] hover:bg-white/15 disabled:opacity-35"
                  >
                    +
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => toggleFavorite(watchInput)}
                className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold backdrop-blur-md transition-colors ${
                  isFav
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-white/20 bg-white/12 text-white hover:bg-white/20"
                }`}
              >
                {isFav ? (
                  <HeartFillIcon size={15} />
                ) : (
                  <HeartOutlineIcon size={15} />
                )}
                <span>{isFav ? t.detail.favorited : t.detail.favorite}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Body */}
      <div className="flex flex-col gap-6 xl:flex-row">
        {/* Left / Main Content */}
        <div className="min-w-0 flex-1 space-y-6">
          {/* Synopsis */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {t.detail.synopsis}
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--text-secondary)]">
              {anime.synopsis || t.detail.noSynopsis}
            </p>
          </section>

          {/* Official YouTube Trailer */}
          {embedUrl && (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h2 className="mb-4 font-display text-lg font-bold text-[var(--text-primary)]">
                {t.detail.trailer}
              </h2>
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black">
                {playTrailer ? (
                  <iframe
                    src={embedUrl}
                    title={`${displayTitle} Official Trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayTrailer(true)}
                    className="group relative flex h-full w-full cursor-pointer items-center justify-center"
                  >
                    <Image
                      src={trailerThumb}
                      alt={`${displayTitle} Trailer Thumbnail`}
                      fill
                      sizes="(max-width: 1280px) 100vw, 65vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/35" />
                    <span className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0e1518] shadow-xl transition-transform group-hover:scale-105">
                      <PlayFillIcon size={18} className="translate-x-[1px]" />
                      <span>{t.detail.playTrailerBtn}</span>
                    </span>
                  </button>
                )}
              </div>
            </section>
          )}

          {/* Characters & Voice Actors (Seiyuu) */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="mb-4 font-display text-lg font-bold text-[var(--text-primary)]">
              {t.detail.characters}
            </h2>

            {anime.characters.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)]">
                {t.detail.noCharacters}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {anime.characters.map((char) => (
                  <div
                    key={char.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-2.5"
                  >
                    {/* Character */}
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-[var(--bg-surface)]">
                        {char.image && (
                          <Image
                            src={char.image}
                            alt={char.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {char.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {char.role}
                        </p>
                      </div>
                    </div>

                    {/* Japanese Voice Actor */}
                    {char.voiceActor && (
                      <div className="flex min-w-0 items-center gap-2.5 text-right">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                            {char.voiceActor.name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                            {char.voiceActor.language}
                          </p>
                        </div>
                        <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-[var(--bg-surface)]">
                          {char.voiceActor.image && (
                            <Image
                              src={char.voiceActor.image}
                              alt={char.voiceActor.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right / Production Metadata Panel */}
        <aside className="w-full shrink-0 xl:w-[330px]">
          <div className="sticky top-24 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="mb-4 font-display text-lg font-bold text-[var(--text-primary)]">
              {t.detail.productionInfo}
            </h2>
            <dl className="divide-y divide-[var(--border-subtle)]">
              {infoRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-2.5 text-xs"
                >
                  <dt className="text-[var(--text-muted)]">{row.label}</dt>
                  <dd className="text-right font-semibold text-[var(--text-primary)] tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      {/* Similar Recommendations */}
      {anime.recommendations.length > 0 && (
        <section className="space-y-4 pt-2">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            {t.detail.recommendations}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {anime.recommendations.slice(0, 10).map((rec) => (
              <AnimeCardV2 key={rec.mal_id} anime={rec} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
