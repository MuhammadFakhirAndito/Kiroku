"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { DirectoryCharacter } from "@/services/anime";
import { useLanguage } from "@/components/providers/app-providers";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartFillIcon,
  SearchIcon,
} from "@/components/icons/kiroku-icons";

type CharactersClientProps = {
  items: DirectoryCharacter[];
  query: string;
  pageInfo: {
    currentPage: number;
    lastPage: number;
    hasNextPage: boolean;
  };
};

export function CharactersClient({
  items,
  query,
  pageInfo,
}: CharactersClientProps) {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [searchInput, setSearchInput] = useState(query);
  const [isPending, startTransition] = useTransition();

  const navigateTo = (nextQ: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/characters?${qs}` : "/characters");
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo(searchInput, 1);
  };

  return (
    <div className="space-y-6">
      {/* Header + Search */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.characters.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.characters.subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex h-11 w-full items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 focus-within:border-[var(--accent)] sm:w-72"
        >
          <SearchIcon
            size={16}
            className="mr-2.5 shrink-0 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t.characters.searchPlaceholder}
            className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
          />
        </form>
      </div>

      {/* Character Grid */}
      <div
        className={`transition-opacity duration-200 ${
          isPending ? "opacity-55" : "opacity-100"
        }`}
      >
        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-6 py-16 text-center text-sm text-[var(--text-secondary)]">
            {t.characters.empty}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
            {items.map((char) => {
              const animeTitle = char.primaryAnime
                ? locale === "en" && char.primaryAnime.title_english
                  ? char.primaryAnime.title_english
                  : char.primaryAnime.title
                : null;

              return (
                <div
                  key={char.id}
                  className="group flex flex-col gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--bg-surface-muted)]">
                    {char.image && (
                      <Image
                        src={char.image}
                        alt={char.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 16vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    )}
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-lg bg-[#0b1013]/80 px-2 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm tabular-nums">
                      <HeartFillIcon size={11} className="text-[var(--accent)]" />
                      {char.favourites.toLocaleString()}
                    </span>
                  </div>

                  <div className="min-w-0 px-0.5">
                    <h3 className="truncate font-display text-[13px] font-semibold text-[var(--text-primary)]">
                      {char.name}
                    </h3>
                    {char.nativeName && (
                      <p className="truncate text-[11px] text-[var(--text-muted)]">
                        {char.nativeName}
                      </p>
                    )}
                    {char.primaryAnime && animeTitle && (
                      <Link
                        href={`/anime/${char.primaryAnime.id}`}
                        className="mt-1.5 block truncate rounded-lg bg-[var(--bg-surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {animeTitle}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination */}
      {items.length > 0 && (pageInfo.currentPage > 1 || pageInfo.hasNextPage) && (
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
          <button
            type="button"
            disabled={pageInfo.currentPage <= 1 || isPending}
            onClick={() => navigateTo(query, Math.max(1, pageInfo.currentPage - 1))}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeftIcon size={16} />
            <span>{t.explore.prev}</span>
          </button>

          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
            {t.explore.page} {String(pageInfo.currentPage).padStart(2, "0")}
          </span>

          <button
            type="button"
            disabled={!pageInfo.hasNextPage || isPending}
            onClick={() => navigateTo(query, pageInfo.currentPage + 1)}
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
