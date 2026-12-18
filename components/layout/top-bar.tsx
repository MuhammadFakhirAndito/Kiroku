"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage, useTheme } from "@/components/providers/app-providers";
import {
  ChevronDownIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SunIcon,
} from "@/components/icons/kiroku-icons";

type TopBarProps = {
  onOpenMobileDrawer: () => void;
};

export function TopBar({ onOpenMobileDrawer }: TopBarProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    if (format !== "all") params.set("format", format.toUpperCase());
    const qs = params.toString();
    router.push(qs ? `/explore?${qs}` : "/explore");
  };

  return (
    <header className="sticky top-0 z-40 flex items-center gap-3 bg-[var(--bg-canvas)]/95 px-4 py-4 backdrop-blur-md lg:px-7 lg:py-5">
      {/* Mobile Menu Trigger */}
      <button
        type="button"
        onClick={onOpenMobileDrawer}
        aria-label={t.nav.openMenu}
        className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] lg:hidden"
      >
        <MenuIcon size={20} />
      </button>

      {/* Format Dropdown (Desktop/Tablet) */}
      <div className="relative hidden sm:block shrink-0">
        <select
          aria-label="Anime format"
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          className="h-[46px] cursor-pointer appearance-none rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-4 pr-10 text-[13px] font-medium text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--border-strong)] focus-visible:border-[var(--accent)]"
        >
          <option value="all">{t.topBar.allTypes}</option>
          <option value="tv">{t.topBar.tv}</option>
          <option value="movie">{t.topBar.movie}</option>
          <option value="ova">{t.topBar.ova}</option>
        </select>
        <ChevronDownIcon
          size={15}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
        />
      </div>

      {/* Full-Width Search Bar + Inline Filter Sliders */}
      <form
        onSubmit={handleSearch}
        className="flex h-[46px] flex-1 items-center rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-4 pr-1.5 transition-colors focus-within:border-[var(--border-strong)]"
      >
        <SearchIcon
          size={17}
          className="mr-3 shrink-0 text-[var(--text-muted)]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.topBar.searchPlaceholder}
          className="h-full w-full min-w-0 bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
        />
        <span
          className="mx-1.5 hidden h-5 w-px bg-[var(--border-subtle)] sm:block"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={() => {
            const params = new URLSearchParams();
            if (query.trim()) params.set("q", query.trim());
            if (format !== "all") params.set("format", format.toUpperCase());
            const qs = params.toString();
            router.push(qs ? `/explore?${qs}` : "/explore");
          }}
          title={t.topBar.filterTooltip}
          aria-label={t.topBar.filterTooltip}
          className="flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
        >
          <SlidersHorizontalIcon size={18} />
        </button>
      </form>

      {/* Right Utilities Cluster */}
      <div className="flex shrink-0 items-center gap-2.5">
        {/* Surprise Me */}
        <button
          type="button"
          onClick={() => router.push("/trending")}
          className="hidden xl:inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)]"
        >
          <SparklesIcon size={13} className="text-[var(--accent)]" />
          <span>{t.topBar.surpriseMe}</span>
        </button>

        {/* Bilingual ID | EN Switcher */}
        <div
          role="group"
          aria-label={t.common.language}
          className="hidden sm:flex h-[46px] items-center rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
        >
          <button
            type="button"
            onClick={() => setLocale("id")}
            className={`cursor-pointer rounded-[10px] px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
              locale === "id"
                ? "bg-[var(--pill-active-bg)] text-[var(--pill-active-fg)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={`cursor-pointer rounded-[10px] px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
              locale === "en"
                ? "bg-[var(--pill-active-bg)] text-[var(--pill-active-fg)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            EN
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={t.topBar.switchTheme}
          title={t.topBar.switchTheme}
          className="inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)]"
        >
          {theme === "dark" ? <MoonIcon size={15} /> : <SunIcon size={15} />}
          <span className="hidden md:inline">
            {theme === "dark" ? t.topBar.darkMode : t.topBar.lightMode}
          </span>
        </button>
      </div>
    </header>
  );
}
