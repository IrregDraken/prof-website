import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Media" };

export default function MediaPage() {
  return <><SiteHeader/><main>
    <section className="bg-[#f7f6f1] py-20 md:py-28"><div className="container"><p className="eyebrow">Media archive</p><h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">A record in pictures and film.</h1><p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">Photographs, video interviews, lectures and media coverage, organised for easy discovery.</p></div></section>
    <section className="container grid gap-6 py-16 md:grid-cols-2"><Link href="/gallery" className="border-t border-[#e5e7e1] py-7"><p className="eyebrow">Photographs</p><h2 className="display mt-4 text-3xl text-[#17372c]">Photo galleries</h2><p className="mt-3 text-sm text-[#68736c]">Browse event albums and professional photographs.</p></Link><Link href="/videos" className="border-t border-[#e5e7e1] py-7"><p className="eyebrow">Moving image</p><h2 className="display mt-4 text-3xl text-[#17372c]">Videos & interviews</h2><p className="mt-3 text-sm text-[#68736c]">Watch lectures, interviews and recorded engagements.</p></Link></section>
  </main><SiteFooter/></>;
}
