"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/app-providers";
import { useWatchlist } from "@/components/providers/watchlist-provider";
import type { WatchStatus } from "@/types/watchlist";
import {
  CloseIcon,
  HeartFillIcon,
  HeartOutlineIcon,
  StarFillIcon,
} from "@/components/icons/kiroku-icons";

type FilterTab = "all" | WatchStatus | "favorites";

const STATUS_OPTIONS: WatchStatus[] = [
  "watching",
  "completed",
  "plan_to_watch",
  "dropped",
];

type WatchlistViewProps = {
  initialTab?: FilterTab;
};

export function WatchlistView({ initialTab = "all" }: WatchlistViewProps) {
  const { locale, t } = useLanguage();
  const { items, setStatus, stepEpisode, toggleFavorite, removeItem } =
    useWatchlist();
  const [activeTab, setActiveTab] = useState<FilterTab>(initialTab);

  const stats = useMemo(() => {
    let watching = 0;
    let completed = 0;
    let totalEpisodes = 0;
    for (const item of items) {
      if (item.status === "watching") watching++;
      if (item.status === "completed") completed++;
      totalEpisodes += item.progress;
    }
    return {
      total: items.length,
      watching,
      completed,
      totalEpisodes,
    };
  }, [items]);

  const counts = useMemo(() => {
    const map: Record<FilterTab, number> = {
      all: items.length,
      watching: 0,
      completed: 0,
      plan_to_watch: 0,
      dropped: 0,
      favorites: 0,
    };
    for (const item of items) {
      map[item.status] += 1;
      if (item.isFavorite) map.favorites += 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const sorted = [...items].sort((a, b) => b.updatedAt - a.updatedAt);
    if (activeTab === "all") return sorted;
    if (activeTab === "favorites") return sorted.filter((i) => i.isFavorite);
    return sorted.filter((i) => i.status === activeTab);
  }, [items, activeTab]);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: t.watchlist.all },
    { key: "watching", label: t.status.watching },
    { key: "completed", label: t.status.completed },
    { key: "plan_to_watch", label: t.status.plan_to_watch },
    { key: "dropped", label: t.status.dropped },
    { key: "favorites", label: t.watchlist.favorites },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Stats Strip */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.watchlist.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.watchlist.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:flex">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
            <p className="text-[11px] font-medium text-[var(--text-muted)]">
              {t.watchlist.totalTracked}
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
            <p className="text-[11px] font-medium text-[var(--text-muted)]">
              {t.status.watching}
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[var(--accent)]">
              {stats.watching}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
            <p className="text-[11px] font-medium text-[var(--text-muted)]">
              {t.watchlist.episodesWatched}
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
              {stats.totalEpisodes}
            </p>
          </div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] transition-colors ${
                active
                  ? "bg-[var(--pill-active-bg)] font-semibold text-[var(--pill-active-fg)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                  active
                    ? "bg-black/15 dark:bg-black/20"
                    : "bg-[var(--bg-surface-muted)] text-[var(--text-muted)]"
                }`}
              >
                {counts[tab.key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-6 py-16 text-center">
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            {items.length === 0 ? t.watchlist.emptyAll : t.watchlist.emptyTab}
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            {t.watchlist.exploreNow}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const displayTitle =
              locale === "en" && item.title_english
                ? item.title_english
                : item.title;
            const totalEps =
              item.episodes && item.episodes > 0 ? item.episodes : null;
            const pct = totalEps
              ? Math.min(100, Math.round((item.progress / totalEps) * 100))
              : item.progress > 0
                ? 40
                : 0;

            return (
              <div
                key={item.mal_id}
                className="flex gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                {/* Poster */}
                <Link
                  href={`/anime/${item.mal_id}`}
                  className="relative h-[132px] w-[94px] shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface-muted)]"
                >
                  <Image
                    src={item.image}
                    alt={displayTitle}
                    fill
                    sizes="100px"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>

                {/* Info & Tracking Controls */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/anime/${item.mal_id}`}
                        className="line-clamp-1 font-display text-[15px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                      >
                        {displayTitle}
                      </Link>
                      <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                        <span>{item.type ?? "TV"}</span>
                        {item.year && (
                          <>
                            <span>•</span>
                            <span>{item.year}</span>
                          </>
                        )}
                        {typeof item.score === "number" && (
                          <>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[var(--star-color)]">
                              <StarFillIcon size={12} />
                              {item.score.toFixed(2)}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item)}
                        aria-label={`Toggle favorite ${displayTitle}`}
                        className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                          item.isFavorite
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {item.isFavorite ? (
                          <HeartFillIcon size={16} />
                        ) : (
                          <HeartOutlineIcon size={16} />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.mal_id)}
                        aria-label={`${t.watchlist.remove} ${displayTitle}`}
                        title={t.watchlist.remove}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--accent)]"
                      >
                        <CloseIcon size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Status Selector + Episode Stepper */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <select
                      aria-label={`Watch status for ${displayTitle}`}
                      value={item.status}
                      onChange={(e) =>
                        setStatus(item, e.target.value as WatchStatus)
                      }
                      className="h-8 cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 text-xs font-semibold text-[var(--text-primary)] outline-none focus-visible:border-[var(--accent)]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {t.status[st]}
                        </option>
                      ))}
                    </select>

                    {/* Episode Stepper */}
                    <div className="inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1.5 font-mono text-xs tabular-nums">
                      <button
                        type="button"
                        onClick={() => stepEpisode(item.mal_id, -1)}
                        disabled={item.progress <= 0}
                        aria-label="Decrease episode"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="min-w-[54px] text-center font-semibold text-[var(--text-primary)]">
                        {t.common.ep} {item.progress}
                        {totalEps ? `/${totalEps}` : ""}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepEpisode(item.mal_id, 1)}
                        disabled={totalEps !== null && item.progress >= totalEps}
                        aria-label="Increase episode"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md font-bold text-[var(--accent)] transition-colors hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Sleek Progress Bar */}
                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor:
                          item.status === "completed"
                            ? "#10b981"
                            : "var(--accent)",
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
