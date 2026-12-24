import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "About" };

export default function AboutPage() {
  return <><SiteHeader/><main>
    <section className="bg-[#f7f6f1] py-20 md:py-28"><div className="container"><p className="eyebrow">About</p><h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">A professional life in scholarship and service.</h1><p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">A clear account of academic formation, professional experience, leadership and public contribution.</p></div></section>
    <section className="container py-16"><div className="max-w-3xl"><h2 className="display text-3xl text-[#17372c]">Biography and career</h2><p className="mt-5 text-sm leading-8 text-[#68736c]">The full biography and career timeline will be added from the professor's latest approved CV. Dates, appointments, qualifications and personal details will be checked before publication.</p></div></section>
  </main><SiteFooter/></>;
}
