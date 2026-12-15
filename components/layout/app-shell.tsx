"use client";

import React, { useEffect, useState } from "react";
import { SidebarContent } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { useLanguage, useTheme } from "@/components/providers/app-providers";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1600px] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Docked Left Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[258px] shrink-0 bg-[var(--bg-surface)] dark:bg-[var(--bg-canvas)] border-r border-[var(--border-subtle)] dark:border-transparent lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[290px] max-w-[85vw] flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] shadow-2xl">
            <div className="flex-1 overflow-y-auto">
              <SidebarContent
                showCloseButton
                onNavigate={() => setMobileOpen(false)}
              />
            </div>

            {/* Mobile Preferences Footer */}
            <div className="border-t border-[var(--border-subtle)] p-4">
              <p className="mb-3 text-[10px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                {t.common.preferences}
              </p>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      locale === "id"
                        ? "bg-[var(--pill-active-bg)] text-[var(--pill-active-fg)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      locale === "en"
                        ? "bg-[var(--pill-active-bg)] text-[var(--pill-active-fg)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    EN
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {theme === "dark" ? t.topBar.darkMode : t.topBar.lightMode}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenMobileDrawer={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 pb-12 pt-1 lg:px-7">{children}</main>
      </div>
    </div>
  );
}
