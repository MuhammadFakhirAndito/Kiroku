import Hero from "@/components/hero";
import AnimeCard from "@/components/animecard";
import { getTopAnime, Anime } from "@/services/anime";

export default async function Home() {
  let trendingAnime: Anime[] = [];

  try {
    trendingAnime = await getTopAnime();
  } catch (error) {
    console.error("Failed to fetch top anime:", error);
  }

  const hasData = Array.isArray(trendingAnime) && trendingAnime.length > 0;

  return (
    <div className="space-y-10">
      <Hero />

      <section>
        <h2 className="mb-6 font-display text-2xl font-bold text-[var(--text-primary)]">
          Trending Anime
        </h2>

        {!hasData && (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
            No anime data available.
          </div>
        )}

        {hasData && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {trendingAnime.slice(0, 10).map((anime: Anime) => (
              <AnimeCard
                key={anime.mal_id}
                id={anime.mal_id}
                title={anime.title}
                image={anime.images.jpg.image_url}
                score={anime.score}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
