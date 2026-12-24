import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContentIndex } from "@/components/content-index";
import { getHomepageData } from "@/lib/sanity";

export const metadata = { title: "Research" };

export default async function ResearchPage() {
  const { focusAreas } = await getHomepageData();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">Research</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Research, questions and contributions.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">Research themes, active projects and scholarly contributions. Each published record is maintained by the owner through the content management system.</p>
          </div>
        </section>
        {focusAreas.length ? (
          <section className="container py-16">
            <p className="eyebrow">Research focus</p>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {focusAreas.map((area, index) => (
                <article key={area._id} className="border-t border-[#e5e7e1] pt-6">
                  <p className="text-[10px] tracking-[.16em] text-[#9b8554]">0{index + 1}</p>
                  <h2 className="display mt-4 text-3xl text-[#17372c]">{area.title}</h2>
                  {area.summary ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{area.summary}</p> : null}
                  {area.description ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{area.description}</p> : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}
        <ContentIndex type="researchProject" eyebrow="Research projects" title="Projects and applied research." description="Explore ongoing and completed research projects, collaborations and field work." emptyMessage="No research projects have been published yet. The owner can add verified project records through the admin panel." />
      </main>
      <SiteFooter />
    </>
  );
}
