import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Videos" };

export default function VideosPage() {
  return <><SiteHeader/><ContentIndex type="video" eyebrow="Watch" title="Videos, interviews and lectures." description="A growing archive of interviews, recorded lectures, conference contributions and media appearances." emptyMessage="No videos have been published yet. The CMS currently supports video links and Mux playback references; direct video upload is a later integration."/><SiteFooter/></>;
}
