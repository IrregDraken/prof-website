import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Teaching" };

export default function TeachingPage() {
  return <><SiteHeader/><main>
    <section className="bg-[#f7f6f1] py-20 md:py-28"><div className="container"><p className="eyebrow">Teaching</p><h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Teaching, learning and academic development.</h1><p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">Courses, teaching interests and learning resources will be organised here.</p></div></section>
    <section className="container py-16"><p className="max-w-2xl text-sm leading-8 text-[#68736c]">Course titles and teaching resources will be added from verified institutional records. The owner can manage approved resources through the CMS.</p></section>
  </main><SiteFooter/></>;
}
