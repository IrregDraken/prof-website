import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getHomepageData } from "@/lib/sanity";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const { profile } = await getHomepageData();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">Contact</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Start a conversation.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">For academic collaboration, speaking invitations, research enquiries and professional correspondence.</p>
          </div>
        </section>
        <section className="container py-16">
          <div className="max-w-2xl border-l-2 border-[#b59a61] pl-6">
            <h2 className="display text-2xl text-[#17372c]">Professional enquiries</h2>
            {profile?.publicEmail ? <p className="mt-4 text-sm text-[#68736c]">Email: <a className="font-semibold text-[#17372c] underline underline-offset-4" href={"mailto:" + profile.publicEmail}>{profile.publicEmail}</a></p> : null}
            {profile?.publicPhone ? <p className="mt-3 text-sm text-[#68736c]">Telephone: <a className="font-semibold text-[#17372c] underline underline-offset-4" href={"tel:" + profile.publicPhone}>{profile.publicPhone}</a></p> : null}
            {profile?.publicLocation ? <p className="mt-3 text-sm text-[#68736c]">Location: {profile.publicLocation}</p> : null}
            {!profile?.publicEmail && !profile?.publicPhone && !profile?.publicLocation ? <p className="mt-4 text-sm leading-7 text-[#68736c]">Approved public contact details will appear here when entered by the owner.</p> : null}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
