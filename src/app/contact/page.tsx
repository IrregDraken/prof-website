import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return <><SiteHeader/><main>
    <section className="bg-[#f7f6f1] py-20 md:py-28"><div className="container"><p className="eyebrow">Contact</p><h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Start a conversation.</h1><p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">For academic collaboration, speaking invitations, research enquiries and professional correspondence.</p></div></section>
    <section className="container py-16"><div className="max-w-2xl border-l-2 border-[#b59a61] pl-6"><h2 className="display text-2xl text-[#17372c]">Professional enquiries</h2><p className="mt-4 text-sm leading-7 text-[#68736c]">Approved public contact details and the enquiry form will be enabled after the owner confirms the preferred contact address and notification destination.</p></div></section>
  </main><SiteFooter/></>;
}
