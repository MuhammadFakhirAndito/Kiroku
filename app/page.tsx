import { getTopAnime, getTrendingAnime } from "@/services/anime";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { GenreDashboard } from "@/components/home/genre-dashboard";

export default async function HomePage() {
  const [trending, topRated] = await Promise.all([
    getTrendingAnime(15),
    getTopAnime(15),
  ]);

  const heroItems = trending.length >= 3 ? trending : topRated;
  const catalogItems = trending.length > 0 ? trending : topRated;

  return (
    <div className="space-y-6">
      <HeroCarousel items={heroItems} />
      <GenreDashboard initialTrending={catalogItems} />
    </div>
  );
}
