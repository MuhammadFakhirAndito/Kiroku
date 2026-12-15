"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/app-providers";
import {
  CalendarFillIcon,
  CloseIcon,
  GroupChatFillIcon,
  HeartFillIcon,
  HomePositionIcon,
  KirokuLogo,
  MonitorPlayIcon,
  SettingsFillIcon,
  TrendingFireIcon,
} from "@/components/icons/kiroku-icons";

type SidebarProps = {
  onNavigate?: () => void;
  showCloseButton?: boolean;
};

export function SidebarContent({ onNavigate, showCloseButton = false }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const primaryLinks = [
    { href: "/", label: t.nav.home, icon: HomePositionIcon },
    { href: "/favorites", label: t.nav.watchlist, icon: HeartFillIcon },
    { href: "/trending", label: t.nav.explore, icon: TrendingFireIcon },
    { href: "/top-rated", label: t.nav.schedule, icon: CalendarFillIcon },
  ];

  const secondaryLinks = [
    { href: "/search", label: t.nav.characters, icon: SettingsFillIcon },
    { href: "/favorites", label: t.nav.history, icon: GroupChatFillIcon },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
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
              key={`${item.href}-${item.label}`}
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

      {/* Secondary Navigation (breathing space, no divider clutter) */}
      <nav aria-label="Secondary navigation" className="mt-6 flex flex-col gap-1.5">
        {secondaryLinks.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href) && item.href !== "/favorites";

          return (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              onClick={onNavigate}
              className={`group flex cursor-pointer items-center gap-3.5 rounded-xl px-2 py-2.5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                active
                  ? "font-semibold text-[var(--text-primary)]"
                  : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon
                size={21}
                className="shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)]"
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Continue Watching Section */}
      <div className="mt-8 flex flex-col gap-3.5">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
            <MonitorPlayIcon size={19} className="text-[var(--text-secondary)]" />
            <span className="font-display text-[14px] font-semibold">
              {t.nav.continueWatching}
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)]">
            0 {t.nav.activeCount}
          </span>
        </div>

        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4 text-xs leading-relaxed text-[var(--text-muted)]">
          {t.nav.emptyContinue}
        </div>
      </div>
    </div>
  );
}
