import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">Terms & conditions</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Terms of website use.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">This draft sets out the basic terms for using the professional website. The owner should approve the final wording before launch.</p>
          </div>
        </section>
        <section className="container max-w-3xl space-y-10 py-16">
          <div><h2 className="display text-2xl text-[#17372c]">Purpose and accuracy</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">The website provides information about professional activities, research, publications, teaching and public engagement. Content is reviewed before publication, but visitors should verify important academic or institutional information with the relevant source.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">Intellectual property</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">Unless otherwise credited, website materials are presented as the intellectual property of their respective rights holders. Publication of an article, photograph or video does not imply that third-party copyright has been transferred. Contact the owner before reproducing material.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">Third-party links</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">Links to journals, publishers, media outlets and other websites are provided for reference. Their content and privacy practices are controlled by those third parties.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">Enquiries and submissions</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">Information submitted through contact or mentorship features must be accurate and must not infringe another person&apos;s rights. The privacy policy explains how submitted information is handled.</p></div>
          <div><h2 className="display text-2xl text-[#17372c]">Governing law and contact</h2><p className="mt-3 text-sm leading-8 text-[#68736c]">The final terms should identify the appropriate governing law, contact details and dispute process after review by the website owner and legal adviser.</p></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
