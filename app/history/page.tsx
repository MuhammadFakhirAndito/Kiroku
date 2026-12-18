"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/app-providers";
import { useWatchHistory } from "@/components/providers/watchlist-provider";
import { StarFillIcon } from "@/components/icons/kiroku-icons";

function formatRelativeTime(
  timestamp: number,
  labels: {
    justNow: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
  }
) {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return labels.justNow;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} ${labels.minutesAgo}`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} ${labels.hoursAgo}`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay} ${labels.daysAgo}`;
}

export default function HistoryPage() {
  const { locale, t } = useLanguage();
  const { history, clearHistory } = useWatchHistory();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.history.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.history.subtitle}
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {t.history.clearAll}
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-6 py-16 text-center">
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.history.empty}
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            {t.watchlist.exploreNow}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {history.map((item) => {
            const title =
              locale === "en" && item.title_english
                ? item.title_english
                : item.title;

            return (
              <Link
                key={`${item.mal_id}-${item.visitedAt}`}
                href={`/anime/${item.mal_id}`}
                className="group flex flex-col gap-2.5 rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <Image
                    src={item.image}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-[#0b1013]/80 px-2 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                    {formatRelativeTime(item.visitedAt, t.history)}
                  </span>
                </div>

                <div className="min-w-0 px-0.5">
                  <h3 className="truncate font-display text-[14px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {title}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[12px] tabular-nums">
                    <span className="text-[var(--text-muted)]">
                      {item.year ?? item.type ?? "TV"}
                    </span>
                    {typeof item.score === "number" && (
                      <>
                        <span className="text-[var(--text-muted)]">•</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--star-color)]">
                          <StarFillIcon size={13} />
                          {item.score.toFixed(2)}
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
