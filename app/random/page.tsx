import { redirect } from "next/navigation";
import { getRandomAnime } from "@/services/anime";

export const dynamic = "force-dynamic";

export default async function RandomAnimePage() {
  const anime = await getRandomAnime();
  if (anime) {
    redirect(`/anime/${anime.mal_id}`);
  }
  redirect("/explore");
}
