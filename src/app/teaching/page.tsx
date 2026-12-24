import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";

export const metadata = { title: "Teaching" };

export default function TeachingPage() {
  return (
    <>
      <SiteHeader />
      <ContentIndex
        type="teachingResource"
        eyebrow="Teaching"
        title="Teaching, learning and academic development."
        description="Courses, teaching interests and approved learning resources."
        emptyMessage="No teaching resources have been published yet. The owner can add course information and approved downloadable materials through the admin panel."
      />
      <SiteFooter />
    </>
  );
}
