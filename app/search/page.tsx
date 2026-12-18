import { redirect } from "next/navigation";

type Props = {
  searchParams: Promise<{
    q?: string;
    type?: string;
    genre?: string;
    sort?: string;
    page?: string;
  }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const params = new URLSearchParams();
  if (sp.q) params.set("q", sp.q);
  if (sp.type) params.set("format", sp.type.toUpperCase());
  if (sp.genre) params.set("genre", sp.genre);
  if (sp.sort) params.set("sort", sp.sort);
  if (sp.page) params.set("page", sp.page);

  const qs = params.toString();
  redirect(qs ? `/explore?${qs}` : "/explore");
}
