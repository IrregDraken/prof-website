import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Engagements" };

export default function EngagementsPage() {
  return <><SiteHeader/><ContentIndex type="engagement" eyebrow="Public engagement" title="Conferences, lectures and professional engagements." description="A record of conferences, keynote addresses, lectures, panels, workshops and other professional activities." emptyMessage="Engagement records will appear here after they have been entered and approved by the owner."/><SiteFooter/></>;
}
