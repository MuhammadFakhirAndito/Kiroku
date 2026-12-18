"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/app-providers";
import { useWatchlist } from "@/components/providers/watchlist-provider";
import {
  CalendarFillIcon,
  CloseIcon,
  GroupChatFillIcon,
  HeartFillIcon,
  HomePositionIcon,
  KirokuLogo,
  MonitorPlayIcon,
  PlayFillIcon,
  SettingsFillIcon,
  TrendingFireIcon,
} from "@/components/icons/kiroku-icons";

type SidebarProps = {
  onNavigate?: () => void;
  showCloseButton?: boolean;
};

export function SidebarContent({
  onNavigate,
  showCloseButton = false,
}: SidebarProps) {
  const pathname = usePathname();
  const { locale, t } = useLanguage();
  const { watchingItems, stepEpisode } = useWatchlist();

  const primaryLinks = [
    { href: "/", label: t.nav.home, icon: HomePositionIcon },
    { href: "/watchlist", label: t.nav.watchlist, icon: HeartFillIcon },
    { href: "/schedule", label: t.nav.schedule, icon: CalendarFillIcon },
    { href: "/explore", label: t.nav.explore, icon: TrendingFireIcon },
  ];

  const secondaryLinks = [
    { href: "/characters", label: t.nav.characters, icon: SettingsFillIcon },
    { href: "/history", label: t.nav.history, icon: GroupChatFillIcon },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/watchlist" && pathname === "/favorites") return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto px-6 py-7">
      {/* Brand Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={onNavigate}
          className="cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <KirokuLogo />
        </Link>

        {showCloseButton && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label={t.nav.closeMenu}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <CloseIcon size={18} />
          </button>
        )}
      </div>

      {/* Primary Navigation */}
      <nav aria-label="Main navigation" className="mt-9 flex flex-col gap-1.5">
        {primaryLinks.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex cursor-pointer items-center gap-3.5 rounded-xl px-2 py-2.5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                active
                  ? "font-semibold text-[var(--text-primary)] dark:text-[#f9f8ff] [html:not(.dark)_&]:text-[var(--accent)]"
                  : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon
                size={21}
                className={`shrink-0 transition-colors ${
                  active
                    ? "text-[var(--text-primary)] dark:text-[#f9f8ff] [html:not(.dark)_&]:text-[var(--accent)]"
                    : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Secondary Navigation */}
      <nav aria-label="Secondary navigation" className="mt-6 flex flex-col gap-1.5">
        {secondaryLinks.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex cursor-pointer items-center gap-3.5 rounded-xl px-2 py-2.5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                active
                  ? "font-semibold text-[var(--text-primary)] dark:text-[#f9f8ff] [html:not(.dark)_&]:text-[var(--accent)]"
                  : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon
                size={21}
                className={`shrink-0 transition-colors ${
                  active
                    ? "text-[var(--text-primary)] dark:text-[#f9f8ff] [html:not(.dark)_&]:text-[var(--accent)]"
                    : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Visual Continue Watching Section */}
      <div className="mt-8 flex flex-col gap-3.5">
        <div className="flex items-center justify-between px-1">
          <Link
            href="/watchlist"
            onClick={onNavigate}
            className="flex items-center gap-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            <MonitorPlayIcon size={19} className="text-[var(--text-secondary)]" />
            <span className="font-display text-[14px] font-semibold">
              {t.nav.continueWatching}
            </span>
          </Link>
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)] tabular-nums">
            {watchingItems.length} {t.nav.activeCount}
          </span>
        </div>

        {watchingItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4 text-xs leading-relaxed text-[var(--text-muted)]">
            {t.nav.emptyContinue}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {watchingItems.slice(0, 3).map((item) => {
              const title =
                locale === "en" && item.title_english
                  ? item.title_english
                  : item.title;
              const totalEps = item.episodes && item.episodes > 0 ? item.episodes : null;
              const pct = totalEps
                ? Math.min(100, Math.round((item.progress / totalEps) * 100))
                : 35;

              return (
                <div
                  key={item.mal_id}
                  className="group relative flex h-[108px] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-[#141d21] p-3 dark:border-white/10"
                >
                  <Image
                    src={item.bannerImage || item.image}
                    alt={title}
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1013]/92 via-[#0b1013]/50 to-[#0b1013]/35"
                    aria-hidden="true"
                  />

                  <Link
                    href={`/anime/${item.mal_id}`}
                    onClick={onNavigate}
                    className="relative z-10 truncate font-display text-[13px] font-semibold text-white hover:underline"
                  >
                    {title}
                  </Link>

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/anime/${item.mal_id}`}
                        onClick={onNavigate}
                        aria-label={`Open ${title}`}
                        className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0e1518] transition-transform hover:scale-105"
                      >
                        <PlayFillIcon size={13} className="translate-x-[1px]" />
                      </Link>

                      <div className="flex items-center gap-1.5">
                        <span className="rounded-lg bg-[#0b1013]/75 px-2 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm tabular-nums">
                          {t.common.ep} {item.progress}
                          {totalEps ? `/${totalEps}` : ""}
                          {totalEps ? ` • ${pct}%` : ""}
                        </span>
                        <button
                          type="button"
                          onClick={() => stepEpisode(item.mal_id, 1)}
                          aria-label={`Increment episode for ${title}`}
                          title="+1 Episode"
                          className="cursor-pointer rounded-lg bg-[var(--accent)] px-2 py-1 font-mono text-[10px] font-bold text-white transition-colors hover:bg-[var(--accent-hover)]"
                        >
                          +1
                        </button>
                      </div>
                    </div>

                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
