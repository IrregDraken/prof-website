import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Publications" };

export default function PublicationsPage() {
  return <><SiteHeader/><ContentIndex type="publication" eyebrow="Academic works" title="Publications and scholarly output." description="A structured catalogue of journal articles, books, chapters, conference papers and research reports, with bibliographic details and external references wherever available." emptyMessage="The publication archive is being prepared. Verified bibliographic records will appear here, including DOI and publisher links where available."/><SiteFooter/></>;
}
