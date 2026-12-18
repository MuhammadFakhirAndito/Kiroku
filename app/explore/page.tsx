import type { Metadata } from "next";
import { discoverAnime, type DiscoverFilters } from "@/services/anime";
import { ExploreClient } from "@/components/explore/explore-client";

export const metadata: Metadata = {
  title: "Explore & Filter",
};

type ExplorePageProps = {
  searchParams: Promise<{
    q?: string;
    genre?: string;
    season?: string;
    year?: string;
    status?: string;
    format?: string;
    type?: string;
    sort?: string;
    page?: string;
  }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const sp = await searchParams;
  const parsedYear = sp.year ? Number(sp.year) : undefined;
  const parsedPage = sp.page ? Number(sp.page) : 1;

  const filters: DiscoverFilters = {
    q: sp.q?.trim() || undefined,
    genre: sp.genre?.trim() || undefined,
    season: sp.season?.toUpperCase() || undefined,
    year:
      parsedYear && Number.isFinite(parsedYear) ? parsedYear : undefined,
    status: sp.status?.toUpperCase() || undefined,
    format: (sp.format ?? sp.type)?.toUpperCase() || undefined,
    sort: sp.sort?.toUpperCase() || undefined,
    page: parsedPage && Number.isFinite(parsedPage) ? Math.max(1, parsedPage) : 1,
    perPage: 20,
  };

  const { items, pageInfo } = await discoverAnime(filters);

  return <ExploreClient items={items} pageInfo={pageInfo} filters={filters} />;
}
