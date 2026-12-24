import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getMentorshipProgrammes } from "@/lib/sanity";

export const metadata = { title: "Mentorship" };

export default async function MentorshipPage() {
  const programmes = await getMentorshipProgrammes();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">Mentorship</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Supporting the next generation of thinkers and practitioners.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">Information about mentorship opportunities, eligibility and application windows.</p>
          </div>
        </section>
        <section className="container py-16">
          {programmes.length ? (
            <div className="grid gap-10 md:grid-cols-2">
              {programmes.map((programme) => (
                <article key={programme._id} className="border-t border-[#e5e7e1] pt-6">
                  <p className="eyebrow">{programme.applicationsOpen ? "Applications open" : "Programme information"}</p>
                  <h2 className="display mt-4 text-3xl text-[#17372c]">{programme.title}</h2>
                  {programme.opensAt || programme.closesAt ? <p className="mt-3 text-xs text-[#8a7650]">{programme.opensAt ? new Date(programme.opensAt).toLocaleDateString() : "Opening date pending"} – {programme.closesAt ? new Date(programme.closesAt).toLocaleDateString() : "Closing date pending"}</p> : null}
                  {programme.description?.length ? <div className="prose-professor mt-5"><PortableText value={programme.description as never} /></div> : null}
                  {programme.eligibility ? <div className="mt-6"><h3 className="text-xs font-semibold uppercase tracking-wide text-[#17372c]">Eligibility</h3><p className="mt-2 text-sm leading-7 text-[#68736c]">{programme.eligibility}</p></div> : null}
                  {programme.applicationInstructions ? <div className="mt-5"><h3 className="text-xs font-semibold uppercase tracking-wide text-[#17372c]">Application information</h3><p className="mt-2 text-sm leading-7 text-[#68736c]">{programme.applicationInstructions}</p></div> : null}
                  <p className="mt-6 text-xs text-[#68736c]">{programme.applicationsOpen ? "For application enquiries, contact the office." : "Applications are currently closed."}</p>
                  {programme.applicationsOpen ? <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Make an enquiry <span aria-hidden="true">↗</span></Link> : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#cbd2cb] px-6 py-16 text-center">
              <p className="display text-2xl text-[#17372c]">No active mentorship programme.</p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#68736c]">Programme announcements and application windows will be published here when available.</p>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
