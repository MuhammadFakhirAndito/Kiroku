export default function HomeLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* 3D Coverflow Hero Wireframe */}
      <div className="relative flex h-[335px] w-full items-center justify-center overflow-hidden sm:h-[375px]">
        <div className="hidden h-[84%] w-[48%] -translate-x-12 rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-60 sm:block" />
        <div className="absolute z-10 h-full w-[94%] rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] sm:w-[78%] lg:w-[66%] xl:w-[58%]" />
        <div className="hidden h-[84%] w-[48%] translate-x-12 rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-60 sm:block" />
      </div>

      {/* Pagination Dots Wireframe */}
      <div className="flex items-center justify-center gap-1.5">
        <div className="h-1.5 w-6 rounded-full bg-[var(--bg-surface-muted)]" />
        <div className="h-1.5 w-1.5 rounded-full bg-[var(--bg-surface-muted)]" />
        <div className="h-1.5 w-1.5 rounded-full bg-[var(--bg-surface-muted)]" />
        <div className="h-1.5 w-1.5 rounded-full bg-[var(--bg-surface-muted)]" />
      </div>

      {/* Genre Pills Strip Wireframe */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2.5 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-24 shrink-0 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
            />
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          <div className="h-[38px] w-[38px] rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
          <div className="h-[38px] w-[38px] rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
        </div>
      </div>

      {/* 5-Column Portrait Grid Wireframe */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="space-y-2.5">
            <div className="aspect-[3/4] w-full rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]" />
            <div className="h-4 w-4/5 rounded-md bg-[var(--bg-surface-muted)]" />
            <div className="h-3 w-1/2 rounded-md bg-[var(--bg-surface-muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
