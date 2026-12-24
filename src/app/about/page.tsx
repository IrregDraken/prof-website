import { PortableText } from "@portabletext/react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getHomepageData } from "@/lib/sanity";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const { profile } = await getHomepageData();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">About</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">A professional life in scholarship and service.</h1>
            {profile?.shortBiography ? <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">{profile.shortBiography}</p> : null}
          </div>
        </section>

        {profile ? (
          <section className="container grid gap-14 py-16 md:grid-cols-[1.4fr_.6fr]">
            <div>
              <h2 className="display text-3xl text-[#17372c]">Biography</h2>
              {profile.fullBiography?.length ? (
                <div className="prose-professor mt-7"><PortableText value={profile.fullBiography as never} /></div>
              ) : (
                <p className="mt-5 text-sm leading-8 text-[#68736c]">The full biography has not yet been published. Approved career and biographical information will appear here when entered by the owner.</p>
              )}
            </div>
            <aside className="space-y-10">
              {profile.qualifications?.length ? (
                <div>
                  <h2 className="display text-2xl text-[#17372c]">Qualifications</h2>
                  <ul className="mt-5 space-y-5">
                    {profile.qualifications.map((item, index) => <li key={item.qualification + (item.institution || "") + index} className="border-t border-[#e5e7e1] pt-4">
                      <p className="text-sm font-semibold text-[#263c31]">{item.qualification}</p>
                      {item.institution ? <p className="mt-1 text-xs text-[#68736c]">{item.institution}</p> : null}
                      {item.year ? <p className="mt-1 text-xs text-[#8a7650]">{item.year}</p> : null}
                    </li>)}
                  </ul>
                </div>
              ) : null}
              {profile.appointments?.length ? (
                <div>
                  <h2 className="display text-2xl text-[#17372c]">Career appointments</h2>
                  <ul className="mt-5 space-y-5">
                    {profile.appointments.map((item, index) => <li key={item.role + (item.institution || "") + index} className="border-t border-[#e5e7e1] pt-4">
                      <p className="text-sm font-semibold text-[#263c31]">{item.role}</p>
                      {item.institution ? <p className="mt-1 text-xs text-[#68736c]">{item.institution}</p> : null}
                      {item.startDate || item.endDate ? <p className="mt-1 text-xs text-[#8a7650]">{item.startDate || "Start date not supplied"} – {item.endDate || "Present"}</p> : null}
                      {item.description ? <p className="mt-2 text-xs leading-6 text-[#68736c]">{item.description}</p> : null}
                    </li>)}
                  </ul>
                </div>
              ) : null}
            </aside>
          </section>
        ) : (
          <section className="container py-16">
            <div className="max-w-3xl">
              <h2 className="display text-3xl text-[#17372c]">Biography and career</h2>
              <p className="mt-5 text-sm leading-8 text-[#68736c]">The full biography and career timeline will be added from the professor&apos;s latest approved CV. Dates, appointments, qualifications and personal details will be checked before publication.</p>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
