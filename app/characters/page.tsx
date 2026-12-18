import type { Metadata } from "next";
import { getDirectoryCharacters } from "@/services/anime";
import { CharactersClient } from "@/components/characters/characters-client";

export const metadata: Metadata = {
  title: "Characters & Voice Actors",
};

type CharactersPageProps = {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
};

export default async function CharactersPage({
  searchParams,
}: CharactersPageProps) {
  const sp = await searchParams;
  const query = sp.q?.trim() ?? "";
  const page = sp.page && Number.isFinite(Number(sp.page)) ? Math.max(1, Number(sp.page)) : 1;

  const { items, pageInfo } = await getDirectoryCharacters(query, page);

  return <CharactersClient items={items} query={query} pageInfo={pageInfo} />;
}
