export default function CharactersLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header + Search Input Wireframe */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="h-8 w-56 rounded-xl bg-[var(--bg-surface-muted)]" />
          <div className="h-4 w-80 max-w-full rounded-lg bg-[var(--bg-surface-muted)]" />
        </div>
        <div className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:w-72" />
      </div>

      {/* 6-Column Character Cards Wireframe */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="space-y-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
          >
            <div className="aspect-[3/4] w-full rounded-xl bg-[var(--bg-surface-muted)]" />
            <div className="h-3.5 w-3/4 rounded-md bg-[var(--bg-surface-muted)]" />
            <div className="h-3 w-1/2 rounded-md bg-[var(--bg-surface-muted)]" />
            <div className="h-6 w-full rounded-lg bg-[var(--bg-surface-muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
