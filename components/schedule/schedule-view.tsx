"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { AiringScheduleItem } from "@/services/anime";
import { useLanguage } from "@/components/providers/app-providers";
import { StarFillIcon } from "@/components/icons/kiroku-icons";

// Display order: Monday (1) -> Sunday (0)
const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;

function formatLocalTime(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000);
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function ScheduleView({ items }: { items: AiringScheduleItem[] }) {
  const { locale, t } = useLanguage();
  const todayDay = new Date().getDay();
  const [selectedDay, setSelectedDay] = useState<number>(todayDay);

  const grouped = useMemo(() => {
    const map = new Map<number, AiringScheduleItem[]>();
    for (const d of WEEKDAY_ORDER) {
      map.set(d, []);
    }
    for (const item of items) {
      const day = new Date(item.airingAt * 1000).getDay();
      const bucket = map.get(day);
      if (bucket) bucket.push(item);
    }
    return map;
  }, [items]);

  const activeItems = grouped.get(selectedDay) ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {t.schedule.title}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {t.schedule.subtitle}
        </p>
      </div>

      {/* Mon–Sun Interactive Day Tabs */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        {WEEKDAY_ORDER.map((dayIdx) => {
          const active = selectedDay === dayIdx;
          const isToday = dayIdx === todayDay;
          const count = grouped.get(dayIdx)?.length ?? 0;

          return (
            <button
              key={dayIdx}
              type="button"
              onClick={() => setSelectedDay(dayIdx)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-xs transition-colors ${
                active
                  ? "bg-[var(--accent)] font-semibold text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono font-semibold">
                {t.schedule.daysShort[dayIdx]}
              </span>
              <span className="hidden sm:inline">
                {t.schedule.daysFull[dayIdx]}
              </span>
              {isToday && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[var(--accent-soft)] text-[var(--accent)]"
                  }`}
                >
                  {t.schedule.today}
                </span>
              )}
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  active ? "text-white/80" : "text-[var(--text-muted)]"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Airing List */}
      {activeItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-6 py-16 text-center text-sm text-[var(--text-secondary)]">
          {t.schedule.emptyDay}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {activeItems.map((entry) => {
            const anime = entry.anime;
            const title =
              locale === "en" && anime.title_english
                ? anime.title_english
                : anime.title;
            const poster =
              anime.images.webp?.large_image_url ||
              anime.images.jpg.large_image_url ||
              anime.images.jpg.image_url;
            const studio = anime.studios?.[0]?.name;

            return (
              <Link
                key={entry.id}
                href={`/anime/${anime.mal_id}`}
                className="group flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                {/* Airing Time */}
                <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[var(--bg-surface-muted)] py-2.5">
                  <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent)]">
                    {formatLocalTime(entry.airingAt)}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                    {t.common.ep} {entry.episode}
                  </span>
                </div>

                {/* Poster */}
                <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface-muted)]">
                  <Image
                    src={poster}
                    alt={title}
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-[15px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {studio && <span className="truncate">{studio}</span>}
                    {typeof anime.score === "number" && (
                      <>
                        {studio && <span>•</span>}
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--star-color)]">
                          <StarFillIcon size={12} />
                          {anime.score.toFixed(2)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
