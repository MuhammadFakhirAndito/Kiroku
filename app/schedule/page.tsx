import type { Metadata } from "next";
import { getWeeklyAiringSchedule } from "@/services/anime";
import { ScheduleView } from "@/components/schedule/schedule-view";

export const metadata: Metadata = {
  title: "Airing Schedule",
};

export default async function SchedulePage() {
  const items = await getWeeklyAiringSchedule();
  return <ScheduleView items={items} />;
}
