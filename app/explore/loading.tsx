export default function ExploreLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Wireframe */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="h-8 w-64 rounded-xl bg-[var(--bg-surface-muted)]" />
          <div className="h-4 w-96 max-w-full rounded-lg bg-[var(--bg-surface-muted)]" />
        </div>
        <div className="h-4 w-28 rounded-lg bg-[var(--bg-surface-muted)]" />
      </div>

      {/* 6-Column Filter Control Bar Wireframe */}
      <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-full rounded-xl bg-[var(--bg-surface-muted)]"
            />
          ))}
        </div>
        <div className="flex gap-2 pt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-7 w-16 rounded-full bg-[var(--bg-surface-muted)]"
            />
          ))}
        </div>
      </div>

      {/* 5-Column Portrait Grid Wireframe */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 15 }).map((_, i) => (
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
