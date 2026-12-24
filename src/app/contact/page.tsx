import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getHomepageData } from "@/lib/sanity";
import { ContactForm } from "@/components/contact-form";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const { profile } = await getHomepageData();
  const contactFormReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);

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
          <div className="mt-16 max-w-2xl">
            <h2 className="display mb-6 text-3xl text-[#17372c]">Send a message</h2>
            {contactFormReady ? <ContactForm /> : <p className="text-sm leading-7 text-[#68736c]">The enquiry form will be enabled once the owner configures the email service and confirms the receiving address.</p>}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
