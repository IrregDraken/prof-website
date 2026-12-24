import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedItems } from "@/lib/sanity";

type Props = {
  type: string;
  title: string;
  eyebrow: string;
  description: string;
  emptyMessage: string;
};

const routeForType: Record<string, string> = {
  activity: "activities",
  publication: "publications",
  engagement: "engagements",
  award: "recognition",
  video: "videos",
  gallery: "gallery",
  researchProject: "research",
  teachingResource: "teaching"
};

export async function ContentIndex({ type, title, eyebrow, description, emptyMessage }: Props) {
  const items = await getPublishedItems(type);
  const route = routeForType[type] ?? type;

  return (
    <section className="min-h-screen">
      <section className="bg-[#f7f6f1] py-20 md:py-28">
        <div className="container">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.05] text-[#17372c] md:text-7xl">{title}</h1>
          <p className="mt-7 max-w-2xl text-sm leading-8 text-[#68736c]">{description}</p>
          {items.length > 0 ? <p className="mt-8 text-[10px] uppercase tracking-[.18em] text-[#8a7650]">{items.length} published {items.length === 1 ? "entry" : "entries"}</p> : null}
        </div>
      </section>
      <section className="container py-16">
        {items.length ? (
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {items.map((item) => (
              <article key={item._id} className="border-t border-[#e5e7e1] pt-6">
                {item.imageUrl ? (
                  <div className="relative mb-6 aspect-[16/9] overflow-hidden bg-[#edf0eb]">
                    <Image src={item.imageUrl} alt={item.imageAlt || item.title || "Published media"} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[.14em] text-[#8a7650]">
                  {item.category || item.publicationType || item.eventType || "Published"}
                  {item.year ? <span>{item.year}</span> : null}
                  {item.activityDate ? <span>{item.activityDate}</span> : null}
                  {item.eventDate ? <span>{item.eventDate}</span> : null}
                  {item.recordedAt ? <span>{item.recordedAt}</span> : null}
                  {item.startDate ? <span>{item.startDate}</span> : null}
                </div>
                <h2 className="display mt-4 text-2xl leading-snug text-[#17372c]">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#68736c]">
                  {item.excerpt || item.summary || (typeof item.description === "string" ? item.description : "") || [item.journalOrPublisher, item.awardingBody, item.authors?.join(", ")].filter(Boolean).join(" · ")}
                </p>
                {item.doi ? <p className="mt-3 text-xs text-[#7b857e]">DOI: {item.doi}</p> : null}
                {item.resourceUrl ? <a href={item.resourceUrl} target="_blank" rel="noreferrer" className="mt-5 mr-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Download file <ArrowUpRight size={14}/></a> : null}
                {item.externalUrl ? <a href={item.externalUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Open source <ArrowUpRight size={14}/></a> : null}
                {item.slug?.current ? <Link href={"/" + route + "/" + item.slug.current} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">View details <ArrowUpRight size={14}/></Link> : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-[#cbd2cb] bg-white px-6 py-16 text-center">
            <p className="display text-2xl text-[#17372c]">Content is being prepared.</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#68736c]">{emptyMessage}</p>
          </div>
        )}
      </section>
    </section>
  );
}
