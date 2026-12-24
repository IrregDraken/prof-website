import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Mic2 } from "lucide-react";
import { getHomepageData } from "@/lib/sanity";

export async function HomePage() {
  const data = await getHomepageData();
  const name = data.profile?.name || "Professor Prince Chinedu Mmom";
  const title = data.profile?.professionalTitle || "Academic · Researcher · Public Leader";
  const biography = data.profile?.shortBiography || "An independent professional platform for academic work, research, publications and public engagement.";
  const pathways = [
    { icon: BookOpen, title: "Academic works", text: "Journal articles, books, chapters and scholarly output.", href: "/publications" },
    { icon: CalendarDays, title: "Activities & engagements", text: "Conferences, lectures, public activities and professional events.", href: "/engagements" },
    { icon: Mic2, title: "Media archive", text: "Interviews, recorded lectures, videos and photo galleries.", href: "/media" }
  ];

  return (
    <main>
      <section className="relative overflow-hidden bg-[#f7f6f1]">
        <div className="container grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.12fr_.88fr] lg:py-24">
          <div className="max-w-[660px]">
            <p className="eyebrow mb-7">Academic work · Research · Public engagement</p>
            <h1 className="display max-w-[680px] text-[clamp(3.4rem,7vw,6.6rem)] leading-[.99] text-[#17372c]">Scholarship, ideas and service.</h1>
            <p className="mt-8 max-w-[520px] text-[15px] leading-8 text-[#68736c]">{biography}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/about" className="button-primary">Discover the profile <ArrowRight size={15} /></Link>
              <Link href="/publications" className="button-outline">Explore academic works</Link>
            </div>
            <div className="mt-16 flex items-center gap-4 text-[10px] uppercase tracking-[.17em] text-[#7b857e]">
              <span className="h-px w-10 bg-[#b59a61]" /> {title}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="absolute -right-5 -top-5 h-full w-full border border-[#c9c1a9]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e7e9e2]">
              {data.profile?.portraitUrl ? (
                <Image src={data.profile.portraitUrl} alt={data.profile.portraitAlt || name} fill priority sizes="(max-width: 1024px) 90vw, 440px" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-10 text-center">
                  <div>
                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#b6c0b5] text-[#6e7c70]"><span className="display text-3xl">PM</span></div>
                    <p className="eyebrow !text-[#788579]">Professional profile</p>
                    <p className="display mt-3 text-2xl text-[#17372c]">{name}</p>
                    <p className="mt-2 text-xs text-[#778179]">Profile portrait will appear here</p>
                  </div>
                </div>
              )}
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#17372c] px-6 py-5 text-white">
              <p className="eyebrow !text-[#d1bd8c]">A platform for</p>
              <p className="display mt-1 text-xl">Knowledge & service</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container grid gap-10 py-20 md:grid-cols-[.7fr_1.3fr] md:items-start">
        <p className="eyebrow pt-2">A professional overview</p>
        <div>
          <p className="display max-w-[800px] text-3xl leading-[1.35] text-[#263c31] md:text-[40px]">A connected view of scholarship, professional experience and public life.</p>
          <p className="mt-6 max-w-[680px] text-sm leading-7 text-[#68736c]">Explore the professor&apos;s biography, research, academic works, professional engagements and media archive. Content is managed directly through the website&apos;s editorial platform.</p>
          <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">More about the professor <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      {data.focusAreas.length > 0 ? (
        <section className="bg-[#f7f6f1] py-20">
          <div className="container">
            <p className="eyebrow">Research highlights</p>
            <h2 className="display mt-4 max-w-3xl text-4xl text-[#17372c] md:text-5xl">Questions that shape the work.</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {data.focusAreas.slice(0, 4).map((area, index) => (
                <article key={area._id} className="border-t border-[#dfe3dc] pt-5">
                  <p className="text-[10px] tracking-[.16em] text-[#9b8554]">0{index + 1}</p>
                  <h3 className="display mt-4 text-2xl text-[#17372c]">{area.title}</h3>
                  {area.summary ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{area.summary}</p> : null}
                </article>
              ))}
            </div>
            <Link href="/research" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Explore research <ArrowRight size={14}/></Link>
          </div>
        </section>
      ) : null}

      {data.features.length > 0 ? (
        <section className="section-pad bg-[#17372c] text-white">
          <div className="container">
            <p className="eyebrow !text-[#d1bd8c]">Selected highlights</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">Featured work and updates.</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {data.features.map((feature) => (
                <article key={feature._id} className="border-t border-[#587064] pt-6">
                  {feature.imageUrl ? <div className="relative mb-6 aspect-[16/10] overflow-hidden"><Image src={feature.imageUrl} alt={feature.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover"/></div> : null}
                  <h3 className="display text-2xl">{feature.title}</h3>
                  {feature.summary ? <p className="mt-3 text-sm leading-7 text-[#c1cec5]">{feature.summary}</p> : null}
                  {feature.link ? <a href={feature.link} target={feature.link.startsWith("/") ? undefined : "_blank"} rel={feature.link.startsWith("/") ? undefined : "noreferrer"} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white">Explore <ArrowRight size={14}/></a> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad">
        <div className="container">
          <p className="eyebrow">Explore the platform</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <h2 className="display max-w-[620px] text-4xl leading-tight text-[#17372c] md:text-5xl">A living record of work, ideas and engagement.</h2>
            <span className="text-xs text-[#7a847d]">Updated by the owner through the admin panel.</span>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {pathways.map(({ icon: Icon, ...item }) => <article key={item.title} className="card-line pt-6">
              <Icon size={22} strokeWidth={1.4} className="text-[#9b8554]" />
              <h3 className="display mt-8 text-2xl text-[#17372c]">{item.title}</h3>
              <p className="mt-3 min-h-[56px] text-sm leading-7 text-[#68736c]">{item.text}</p>
              <Link href={item.href} className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Explore <ArrowRight size={14}/></Link>
            </article>)}
          </div>
        </div>
      </section>

      {data.activities.length > 0 ? (
        <section className="bg-[#f7f6f1] py-20">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div><p className="eyebrow">Latest updates</p><h2 className="display mt-4 text-4xl text-[#17372c] md:text-5xl">Recent activities.</h2></div>
              <Link href="/activities" className="inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">All activities <ArrowRight size={14}/></Link>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {data.activities.map((item) => (
                <article key={item._id} className="border-t border-[#dfe3dc] pt-5">
                  <p className="text-[10px] uppercase tracking-[.14em] text-[#8a7650]">{item.category || "Activity"}{item.activityDate ? " · " + item.activityDate : ""}</p>
                  <h3 className="display mt-4 text-2xl text-[#17372c]">{item.title}</h3>
                  {item.excerpt ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{item.excerpt}</p> : null}
                  {item.slug?.current ? <Link href={"/activities/" + item.slug.current} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Read update <ArrowRight size={14}/></Link> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {data.publications.length > 0 ? (
        <section className="container py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow">Academic output</p><h2 className="display mt-4 text-4xl text-[#17372c] md:text-5xl">Selected publications.</h2></div>
            <Link href="/publications" className="inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Full publication list <ArrowRight size={14}/></Link>
          </div>
          <div className="mt-12 divide-y divide-[#e5e7e1] border-y border-[#e5e7e1]">
            {data.publications.map((item) => (
              <article key={item._id} className="grid gap-3 py-6 md:grid-cols-[100px_1fr]">
                <p className="text-xs text-[#8a7650]">{item.year || item.publicationType || "Publication"}</p>
                <div><h3 className="display text-2xl text-[#17372c]">{item.title}</h3><p className="mt-2 text-xs leading-6 text-[#68736c]">{[item.authors?.join(", "), item.journalOrPublisher].filter(Boolean).join(" · ")}</p></div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {data.engagements.length > 0 ? (
        <section className="bg-[#f7f6f1] py-20">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div><p className="eyebrow">Professional engagements</p><h2 className="display mt-4 text-4xl text-[#17372c] md:text-5xl">On the record.</h2></div>
              <Link href="/engagements" className="inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">All engagements <ArrowRight size={14}/></Link>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {data.engagements.map((item) => (
                <article key={item._id} className="border-t border-[#dfe3dc] pt-5">
                  <p className="text-[10px] uppercase tracking-[.14em] text-[#8a7650]">{item.eventType || "Engagement"}{item.startDate ? " · " + item.startDate : ""}</p>
                  <h3 className="display mt-4 text-2xl text-[#17372c]">{item.title}</h3>
                  {item.role || item.venue ? <p className="mt-3 text-sm leading-7 text-[#68736c]">{item.role || item.venue}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {data.awards.length > 0 ? (
        <section className="bg-[#f7f6f1] py-20">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div><p className="eyebrow">Recognition</p><h2 className="display mt-4 text-4xl text-[#17372c] md:text-5xl">Selected honours.</h2></div>
              <Link href="/recognition" className="inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">All recognition <ArrowRight size={14}/></Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {data.awards.map((award) => (
                <article key={award._id} className="border-t border-[#dfe3dc] pt-5">
                  <p className="text-[10px] uppercase tracking-[.14em] text-[#8a7650]">{award.awardingBody || "Recognition"}{award.awardDate ? " · " + award.awardDate : ""}</p>
                  <h3 className="display mt-4 text-2xl text-[#17372c]">{award.title}</h3>
                  {award.slug?.current ? <Link href={"/recognition/" + award.slug.current} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">View recognition <ArrowRight size={14}/></Link> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-20">
        <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div><p className="eyebrow">Connect & collaborate</p><h2 className="display mt-4 max-w-[650px] text-4xl leading-tight text-[#17372c] md:text-5xl">For academic exchange and professional enquiries.</h2></div>
          <Link href="/contact" className="button-primary shrink-0">Get in touch <ArrowRight size={15}/></Link>
        </div>
      </section>
    </main>
  );
}
