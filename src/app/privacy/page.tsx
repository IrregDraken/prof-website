import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">Privacy</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Privacy and information handling.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">This page explains the intended approach to information submitted through this professional website.</p>
          </div>
        </section>
        <section className="container max-w-3xl space-y-10 py-16">
          <div><h2 className="display text-2xl text-[#17372c]">Information collected</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">The public website is designed to display approved professional information and media. When the contact form is enabled, it requests a name, email address, optional phone number, subject and message so the office can respond. Mentorship application data will be collected only after a separate private application workflow and retention policy have been approved.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">How information is used</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">Contact enquiries are routed through the configured email service to the owner&apos;s designated receiving address. Submitted information should be used only to respond to the enquiry and maintain website security. Private application documents must be stored separately from public media. The owner must define retention and deletion procedures before enabling any application workflow.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">Storage and access</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">Access to administrative content is restricted to authorised accounts. Optional website managers are granted access only at the owner&apos;s discretion and can have their access revoked.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">Questions and requests</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">For privacy-related questions or requests, use the website contact page. The final production policy should be reviewed and completed with the owner&apos;s confirmed contact details, service providers and retention periods before forms are activated.</p></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
