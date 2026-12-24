import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Photo Galleries" };

export default function GalleryPage() {
  return <><SiteHeader/><ContentIndex type="gallery" eyebrow="Photographs" title="Photo galleries." description="Photographic records of professional activities, conferences, visits and public engagements." emptyMessage="No photo albums have been published yet. The owner can create albums and upload multiple photographs through the CMS."/><SiteFooter/></>;
}
