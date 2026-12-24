import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Videos" };

export default function VideosPage() {
  return <><SiteHeader/><ContentIndex type="video" eyebrow="Watch" title="Videos, interviews and lectures." description="A growing archive of interviews, recorded lectures, conference contributions and media appearances." emptyMessage="No videos have been published yet. The owner can add an external video link or upload a video directly to Mux from the admin panel."/><SiteFooter/></>;
}
