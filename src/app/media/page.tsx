import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublishedItems } from "@/lib/sanity";

export const metadata = { title: "Media & Outreach" };

export default async function MediaPage() {
  const [appearances, activities] = await Promise.all([
    getPublishedItems("mediaAppearance"),
    getPublishedItems("activity")
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7f6f1] py-20 md:py-28">
          <div className="container">
            <p className="eyebrow">Media & outreach</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">Ideas in public conversation.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">Media appearances, interviews, public outreach and professional activities.</p>
          </div>
        </section>
        <section className="container py-16">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div><p className="eyebrow">Press & interviews</p><h2 className="display mt-3 text-4xl text-[#17372c]">Media appearances.</h2></div>
            <Link href="/videos" className="text-xs font-semibold text-[#17372c]">Video archive ↗</Link>
          </div>
          {appearances.length ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {appearances.map((item) => (
                <article key={item._id} className="border-t border-[#e5e7e1] pt-5">
                  <p className="text-[10px] uppercase tracking-[.14em] text-[#8a7650]">{item.mediaOutlet || "Media"}{item.appearanceDate ? " · " + item.appearanceDate : ""}</p>
                  <h3 className="display mt-4 text-2xl text-[#17372c]">{item.title}</h3>
                  {typeof item.description === "string" ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{item.description}</p> : null}
                  {item.externalUrl ? <a href={item.externalUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Read / watch original <ArrowUpRight size={14}/></a> : null}
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-8 border-t border-[#e5e7e1] pt-6 text-sm text-[#68736c]">Verified media appearances will be published here.</p>
          )}
        </section>
        <section className="bg-[#f7f6f1] py-16">
          <div className="container">
            <p className="eyebrow">Public engagement</p>
            <h2 className="display mt-3 text-4xl text-[#17372c]">Outreach & activities.</h2>
            {activities.length ? (
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {activities.slice(0, 6).map((item) => (
                  <article key={item._id} className="border-t border-[#dfe3dc] pt-5">
                    <p className="text-[10px] uppercase tracking-[.14em] text-[#8a7650]">{item.category || "Activity"}{item.activityDate ? " · " + item.activityDate : ""}</p>
                    <h3 className="display mt-4 text-2xl text-[#17372c]">{item.title}</h3>
                    {item.excerpt ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{item.excerpt}</p> : null}
                    {item.slug?.current ? <Link href={"/activities/" + item.slug.current} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Read update <ArrowUpRight size={14}/></Link> : null}
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-8 border-t border-[#dfe3dc] pt-6 text-sm text-[#68736c]">Verified outreach activities will be published here.</p>
            )}
          </div>
        </section>
        <section className="container grid gap-6 py-16 md:grid-cols-2">
          <Link href="/gallery" className="border-t border-[#e5e7e1] py-7"><p className="eyebrow">Photographs</p><h2 className="display mt-4 text-3xl text-[#17372c]">Photo galleries</h2><p className="mt-3 text-sm text-[#68736c]">Browse event albums and approved professional photographs.</p></Link>
          <Link href="/videos" className="border-t border-[#e5e7e1] py-7"><p className="eyebrow">Moving image</p><h2 className="display mt-4 text-3xl text-[#17372c]">Videos & interviews</h2><p className="mt-3 text-sm text-[#68736c]">Watch lectures, interviews and recorded engagements.</p></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
