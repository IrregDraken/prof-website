import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Mentorship" };

export default function MentorshipPage() {
  return <><SiteHeader/><main>
    <section className="bg-[#f7f6f1] py-20 md:py-28"><div className="container"><p className="eyebrow">Mentorship</p><h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Supporting the next generation of thinkers and practitioners.</h1><p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">Information about mentorship opportunities, eligibility and application windows will be published here.</p></div></section>
    <section className="container py-16"><div className="max-w-2xl border-l-2 border-[#b59a61] pl-6"><h2 className="display text-2xl text-[#17372c]">Programme information</h2><p className="mt-4 text-sm leading-7 text-[#68736c]">The application process is not yet enabled. It will only be activated after eligibility, application questions, data handling and private document storage have been agreed with the owner.</p></div></section>
  </main><SiteFooter/></>;
}
