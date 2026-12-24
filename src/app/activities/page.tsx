import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Activities" };

export default function ActivitiesPage() {
  return <><SiteHeader/><ContentIndex type="activity" eyebrow="Latest updates" title="Activities and updates." description="News, official activities, appointments, visits and announcements from the professor's professional work." emptyMessage="There are no published activities yet. New updates can be created directly from the owner admin panel."/><SiteFooter/></>;
}
