export default function AnimeDetailLoading() {
  return (
    <div className="space-y-7 animate-pulse">
      <div className="h-6 w-36 rounded-full bg-[var(--bg-surface-muted)]" />

      <div className="flex flex-col gap-6 rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 md:flex-row">
        <div className="h-[268px] w-[190px] shrink-0 rounded-2xl bg-[var(--bg-surface-muted)]" />
        <div className="flex flex-1 flex-col justify-end gap-4">
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-lg bg-[var(--bg-surface-muted)]" />
            <div className="h-6 w-20 rounded-lg bg-[var(--bg-surface-muted)]" />
            <div className="h-6 w-24 rounded-lg bg-[var(--bg-surface-muted)]" />
          </div>
          <div className="h-10 w-3/4 rounded-xl bg-[var(--bg-surface-muted)]" />
          <div className="h-4 w-1/3 rounded-lg bg-[var(--bg-surface-muted)]" />
          <div className="flex gap-2.5 pt-2">
            <div className="h-10 w-40 rounded-full bg-[var(--bg-surface-muted)]" />
            <div className="h-10 w-28 rounded-full bg-[var(--bg-surface-muted)]" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row">
        <div className="flex-1 space-y-6">
          <div className="h-44 rounded-2xl bg-[var(--bg-surface)]" />
          <div className="aspect-video rounded-2xl bg-[var(--bg-surface)]" />
        </div>
        <div className="h-96 w-full rounded-2xl bg-[var(--bg-surface)] xl:w-[330px]" />
      </div>
    </div>
  );
}
