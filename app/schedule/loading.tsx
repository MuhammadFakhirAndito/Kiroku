export default function ScheduleLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Wireframe */}
      <div className="space-y-2">
        <div className="h-8 w-56 rounded-xl bg-[var(--bg-surface-muted)]" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-[var(--bg-surface-muted)]" />
      </div>

      {/* 7 Weekday Tabs Wireframe */}
      <div className="flex items-center gap-2 overflow-hidden pb-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="h-10 w-28 shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          />
        ))}
      </div>

      {/* 2-Column Schedule Cards Wireframe */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
          >
            <div className="h-14 w-14 shrink-0 rounded-xl bg-[var(--bg-surface-muted)]" />
            <div className="h-16 w-12 shrink-0 rounded-xl bg-[var(--bg-surface-muted)]" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 rounded-md bg-[var(--bg-surface-muted)]" />
              <div className="h-3 w-1/2 rounded-md bg-[var(--bg-surface-muted)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
