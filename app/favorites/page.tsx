import type { Metadata } from "next";
import { WatchlistView } from "@/components/watchlist/watchlist-view";

export const metadata: Metadata = {
  title: "Favorites",
};

export default function FavoritesPage() {
  return <WatchlistView initialTab="favorites" />;
}
