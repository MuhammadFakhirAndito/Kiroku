"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  EXPLORE_GENRES,
  type Anime,
  type DiscoverFilters,
  type DiscoverPageInfo,
} from "@/services/anime";
import { AnimeCardV2 } from "@/components/anime/anime-card-v2";
import { useLanguage } from "@/components/providers/app-providers";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  SearchIcon,
} from "@/components/icons/kiroku-icons";

type ExploreClientProps = {
  items: Anime[];
  pageInfo: DiscoverPageInfo;
  filters: DiscoverFilters;
};

const YEARS = Array.from({ length: 32 }, (_, idx) => 2026 - idx);

function buildExploreUrl(next: DiscoverFilters): string {
  const params = new URLSearchParams();
  if (next.q?.trim()) params.set("q", next.q.trim());
  if (next.genre) params.set("genre", next.genre);
  if (next.season) params.set("season", next.season);
  if (next.year) params.set("year", String(next.year));
  if (next.status) params.set("status", next.status);
  if (next.format) params.set("format", next.format);
  if (next.sort && next.sort !== "TRENDING_DESC") params.set("sort", next.sort);
  if (next.page && next.page > 1) params.set("page", String(next.page));
  const qs = params.toString();
  return qs ? `/explore?${qs}` : "/explore";
}

export function ExploreClient({
  items,
  pageInfo,
  filters,
}: ExploreClientProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const [searchInput, setSearchInput] = useState(filters.q ?? "");

  const navigateWith = (patch: Partial<DiscoverFilters>, resetPage = true) => {
    const merged: DiscoverFilters = {
      ...filters,
      ...patch,
      page: resetPage ? 1 : (patch.page ?? filters.page ?? 1),
    };
    startTransition(() => {
      router.push(buildExploreUrl(merged));
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateWith({ q: searchInput.trim() || undefined }, true);
  };

  const handleReset = () => {
    setSearchInput("");
    startTransition(() => {
      router.push("/explore");
    });
  };

  const activeChips: { label: string; onClear: () => void }[] = [];
  if (filters.q) {
    activeChips.push({
      label: `"${filters.q}"`,
      onClear: () => {
        setSearchInput("");
        navigateWith({ q: undefined });
      },
    });
  }
  if (filters.genre) {
    activeChips.push({
      label: filters.genre,
      onClear: () => navigateWith({ genre: undefined }),
    });
  }
  if (filters.season) {
    activeChips.push({
      label: filters.season,
      onClear: () => navigateWith({ season: undefined }),
    });
  }
  if (filters.year) {
    activeChips.push({
      label: String(filters.year),
      onClear: () => navigateWith({ year: undefined }),
    });
  }
  if (filters.status) {
    const statusLabel =
      filters.status === "RELEASING"
        ? t.explore.statusAiring
        : filters.status === "FINISHED"
          ? t.explore.statusFinished
          : t.explore.statusUpcoming;
    activeChips.push({
      label: statusLabel,
      onClear: () => navigateWith({ status: undefined }),
    });
  }
  if (filters.format) {
    activeChips.push({
      label: filters.format,
      onClear: () => navigateWith({ format: undefined }),
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.explore.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.explore.subtitle}
          </p>
        </div>

        <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
          {pageInfo.total.toLocaleString()} {t.explore.resultsFound}
        </p>
      </div>

      {/* Multi-Filter Control Bar */}
      <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {/* Keyword Search */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex h-10 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 focus-within:border-[var(--accent)]"
          >
            <SearchIcon
              size={15}
              className="mr-2 shrink-0 text-[var(--text-muted)]"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t.explore.searchPlaceholder}
              className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
            />
          </form>

          {/* Genre Select */}
          <div className="relative">
            <select
              aria-label="Filter by genre"
              value={filters.genre ?? ""}
              onChange={(e) =>
                navigateWith({ genre: e.target.value || undefined })
              }
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] pl-3 pr-8 text-xs font-medium text-[var(--text-primary)] outline-none focus-visible:border-[var(--accent)]"
            >
              <option value="">{t.explore.genre}</option>
              {EXPLORE_GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>

          {/* Season Select */}
          <div className="relative">
            <select
              aria-label="Filter by season"
              value={filters.season ?? ""}
              onChange={(e) =>
                navigateWith({ season: e.target.value || undefined })
              }
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] pl-3 pr-8 text-xs font-medium text-[var(--text-primary)] outline-none focus-visible:border-[var(--accent)]"
            >
              <option value="">{t.explore.season}</option>
              <option value="WINTER">{t.explore.seasonWinter}</option>
              <option value="SPRING">{t.explore.seasonSpring}</option>
              <option value="SUMMER">{t.explore.seasonSummer}</option>
              <option value="FALL">{t.explore.seasonFall}</option>
            </select>
            <ChevronDownIcon
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>

          {/* Year Select */}
          <div className="relative">
            <select
              aria-label="Filter by year"
              value={filters.year ? String(filters.year) : ""}
              onChange={(e) =>
                navigateWith({
                  year: e.target.value ? Number(e.target.value) : undefined,
                })
              }
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] pl-3 pr-8 font-mono text-xs font-medium text-[var(--text-primary)] outline-none focus-visible:border-[var(--accent)]"
            >
              <option value="">{t.explore.year}</option>
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>

          {/* Status Select */}
          <div className="relative">
            <select
              aria-label="Filter by status"
              value={filters.status ?? ""}
              onChange={(e) =>
                navigateWith({ status: e.target.value || undefined })
              }
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] pl-3 pr-8 text-xs font-medium text-[var(--text-primary)] outline-none focus-visible:border-[var(--accent)]"
            >
              <option value="">{t.explore.status}</option>
              <option value="RELEASING">{t.explore.statusAiring}</option>
              <option value="FINISHED">{t.explore.statusFinished}</option>
              <option value="NOT_YET_RELEASED">
                {t.explore.statusUpcoming}
              </option>
            </select>
            <ChevronDownIcon
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>

          {/* Sort Select */}
          <div className="relative">
            <select
              aria-label="Sort anime"
              value={filters.sort ?? "TRENDING_DESC"}
              onChange={(e) => navigateWith({ sort: e.target.value })}
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] pl-3 pr-8 text-xs font-semibold text-[var(--text-primary)] outline-none focus-visible:border-[var(--accent)]"
            >
              <option value="TRENDING_DESC">
                {t.explore.sort}: {t.explore.sortTrending}
              </option>
              <option value="SCORE_DESC">
                {t.explore.sort}: {t.explore.sortScore}
              </option>
              <option value="POPULARITY_DESC">
                {t.explore.sort}: {t.explore.sortPopular}
              </option>
              <option value="START_DATE_DESC">
                {t.explore.sort}: {t.explore.sortNewest}
              </option>
              <option value="FAVOURITES_DESC">
                {t.explore.sort}: {t.explore.sortFavorites}
              </option>
            </select>
            <ChevronDownIcon
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
          </div>
        </div>

        {/* Format Quick Pills + Active Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {["", "TV", "MOVIE", "OVA", "ONA"].map((fmt) => {
              const active = (filters.format ?? "") === fmt;
              return (
                <button
                  key={fmt || "ALL"}
                  type="button"
                  onClick={() => navigateWith({ format: fmt || undefined })}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] transition-colors ${
                    active
                      ? "bg-[var(--pill-active-bg)] font-semibold text-[var(--pill-active-fg)]"
                      : "bg-[var(--bg-surface-muted)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {fmt === "" ? t.explore.format : fmt}
                </button>
              );
            })}
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>{chip.label}</span>
                  <CloseIcon size={12} />
                </button>
              ))}
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {t.explore.reset}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results Grid */}
      <div
        className={`transition-opacity duration-200 ${
          isPending ? "opacity-55" : "opacity-100"
        }`}
      >
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-6 py-16 text-center">
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              {t.explore.empty}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              {t.explore.reset}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {items.map((anime) => (
              <AnimeCardV2 key={anime.mal_id} anime={anime} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination Bar */}
      {items.length > 0 && (pageInfo.currentPage > 1 || pageInfo.hasNextPage) && (
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
          <button
            type="button"
            disabled={pageInfo.currentPage <= 1 || isPending}
            onClick={() =>
              navigateWith({ page: Math.max(1, pageInfo.currentPage - 1) }, false)
            }
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeftIcon size={16} />
            <span>{t.explore.prev}</span>
          </button>

          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
            {t.explore.page} {String(pageInfo.currentPage).padStart(2, "0")} /{" "}
            {String(pageInfo.lastPage).padStart(2, "0")}
          </span>

          <button
            type="button"
            disabled={!pageInfo.hasNextPage || isPending}
            onClick={() =>
              navigateWith({ page: pageInfo.currentPage + 1 }, false)
            }
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>{t.explore.next}</span>
            <ChevronRightIcon size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
