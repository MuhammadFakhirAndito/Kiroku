import type { Metadata } from "next";
import Link from "next/link";
import { getAnimeDetail } from "@/services/anime";
import { AnimeDetailView } from "@/components/anime/anime-detail-view";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const anime = await getAnimeDetail(id);
  if (!anime) {
    return { title: "Anime Not Found" };
  }
  return {
    title: anime.title,
    description: anime.synopsis?.slice(0, 160) ?? undefined,
  };
}

export default async function AnimeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const anime = await getAnimeDetail(id);

  if (!anime) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Anime tidak ditemukan
        </h1>
        <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
          Data anime yang kamu cari tidak tersedia atau ID tidak valid.
        </p>
        <Link
          href="/explore"
          className="mt-6 inline-flex h-10 items-center rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          Kembali ke Eksplorasi
        </Link>
      </div>
    );
  }

  return <AnimeDetailView anime={anime} />;
}
