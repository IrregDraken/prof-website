import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Research" };

export default function ResearchPage() {
  return <><SiteHeader/><ContentIndex type="researchProject" eyebrow="Research" title="Research, questions and contributions." description="Explore research themes, projects and outputs. Project records will be published as verified information is added through the content management system." emptyMessage="No research projects have been published yet. The owner can add projects through the website administration area."/><SiteFooter/></>;
}
