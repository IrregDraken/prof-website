import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Recognition" };

export default function RecognitionPage() {
  return <><SiteHeader/><ContentIndex type="award" eyebrow="Recognition" title="Awards, honours and professional recognition." description="A documented record of awards and recognitions, with awarding institutions and supporting references wherever available." emptyMessage="Only verified awards and honours will be published. No placeholder or unconfirmed entries will be displayed."/><SiteFooter/></>;
}
