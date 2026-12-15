import type { Anime } from "@/services/anime";
import { AnimeCardV2 } from "@/components/anime/anime-card-v2";

type AnimeGridProps = {
  anime: Anime[];
};

export default function AnimeGrid({ anime }: AnimeGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {anime.map((item) => (
        <AnimeCardV2 key={item.mal_id} anime={item} />
      ))}
    </div>
  );
}
