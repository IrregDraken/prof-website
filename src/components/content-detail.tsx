import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPublishedItemBySlug } from "@/lib/sanity";
import { MuxVideoPlayer } from "@/components/mux-video-player";

type Props = { type: string; slug: string };

function getVideoEmbed(url?: string) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return "https://www.youtube-nocookie.com/embed/" + parsed.pathname.slice(1);
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? "https://www.youtube-nocookie.com/embed/" + id : null;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id ? "https://player.vimeo.com/video/" + id : null;
    }
  } catch {
    return null;
  }
  return null;
}

export async function ContentDetail({ type, slug }: Props) {
  const item = await getPublishedItemBySlug(type, slug);
  if (!item) notFound();

  const category = item.category || item.publicationType || item.eventType || "Professional record";
  const embedUrl = getVideoEmbed(item.videoUrl || item.externalUrl);
  const backHref = type === "activity" ? "/activities" : type === "publication" ? "/publications" : type === "engagement" ? "/engagements" : type === "award" ? "/recognition" : type === "video" ? "/videos" : type === "gallery" ? "/gallery" : "/research";
  const body = Array.isArray(item.body) ? item.body : Array.isArray(item.description) ? item.description : [];

  return (
    <main className="min-h-screen">
      <section className="bg-[#f7f6f1] py-16 md:py-24">
        <div className="container max-w-5xl">
          <Link href={backHref} className="mb-10 inline-flex items-center gap-2 text-xs text-[#65736a]"><ArrowLeft size={14}/> Back to archive</Link>
          <p className="eyebrow">{category}</p>
          <h1 className="display mt-5 max-w-4xl text-4xl leading-[1.08] text-[#17372c] md:text-6xl">{item.title}</h1>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#758078]">
            {item.activityDate ? <span>{item.activityDate}</span> : null}
            {item.eventDate ? <span>{item.eventDate}</span> : null}
            {item.recordedAt ? <span>{item.recordedAt}</span> : null}
            {item.startDate ? <span>{item.startDate}{item.endDate ? " – " + item.endDate : ""}</span> : null}
            {item.year ? <span>{item.year}</span> : null}
            {item.venue || item.location ? <span>{item.venue || item.location}</span> : null}
          </div>
          {item.excerpt || item.summary ? <p className="mt-8 max-w-3xl text-base leading-8 text-[#68736c]">{item.excerpt || item.summary}</p> : null}
        </div>
      </section>

      <article className="container max-w-4xl py-14 md:py-20">
        {item.imageUrl ? (
          <div className="relative mb-12 aspect-[16/9] overflow-hidden bg-[#edf0eb]">
            <Image src={item.imageUrl} alt={item.imageAlt || item.title || "Published media"} fill priority sizes="(max-width: 900px) 100vw, 900px" className="object-cover"/>
          </div>
        ) : null}

        {type === "video" && item.sourceType === "mux" && item.muxPlaybackId ? (
          <div className="mb-12 overflow-hidden rounded-sm bg-black">
            <MuxVideoPlayer playbackId={item.muxPlaybackId} title={item.title} />
          </div>
        ) : null}
        {type === "video" && embedUrl ? (
          <div className="relative mb-12 aspect-video overflow-hidden bg-black">
            <iframe src={embedUrl} title={item.title || "Video"} className="absolute inset-0 h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          </div>
        ) : null}
        {type === "video" && !embedUrl && item.sourceType !== "mux" && item.externalUrl ? (
          <a href={item.externalUrl} target="_blank" rel="noreferrer" className="mb-10 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Watch original video <ArrowUpRight size={14}/></a>
        ) : null}

        {type === "publication" ? (
          <dl className="mb-12 grid gap-5 border-y border-[#e5e7e1] py-7 sm:grid-cols-2">
            {item.authors?.length ? <div><dt className="eyebrow">Authors</dt><dd className="mt-2 text-sm leading-7 text-[#39483f]">{item.authors.join(", ")}</dd></div> : null}
            {item.journalOrPublisher ? <div><dt className="eyebrow">Journal / publisher</dt><dd className="mt-2 text-sm leading-7 text-[#39483f]">{item.journalOrPublisher}</dd></div> : null}
            {item.doi ? <div><dt className="eyebrow">DOI</dt><dd className="mt-2 text-sm text-[#39483f]">{item.doi}</dd></div> : null}
            {item.volume || item.issue || item.pages ? <div><dt className="eyebrow">Bibliographic details</dt><dd className="mt-2 text-sm text-[#39483f]">{[item.volume ? "Vol. " + item.volume : "", item.issue ? "Issue " + item.issue : "", item.pages ? "pp. " + item.pages : ""].filter(Boolean).join(" · ")}</dd></div> : null}
          </dl>
        ) : null}

        {item.abstract ? <section className="mb-10"><h2 className="display mb-4 text-3xl text-[#17372c]">Abstract</h2><p className="text-sm leading-8 text-[#59675f]">{item.abstract}</p></section> : null}
        {typeof item.description === "string" ? <section className="mb-10"><p className="text-sm leading-8 text-[#59675f]">{item.description}</p></section> : null}
        {body.length ? <div className="prose-professor"><PortableText value={body as never} /></div> : null}
        {item.photos?.length ? (
          <section className="mt-14">
            <h2 className="display mb-7 text-3xl text-[#17372c]">Photo gallery</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {item.photos.map((photo, index) => photo.url ? (
                <figure key={photo.url + index}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#edf0eb]"><Image src={photo.url} alt={photo.alt || item.title || "Gallery photograph"} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover"/></div>
                  {photo.caption ? <figcaption className="mt-2 text-xs text-[#758078]">{photo.caption}</figcaption> : null}
                </figure>
              ) : null)}
            </div>
          </section>
        ) : null}
        {item.keywords?.length ? <div className="mt-12 flex flex-wrap gap-2">{item.keywords.map((word) => <span key={word} className="border border-[#dce2dc] px-3 py-2 text-[10px] uppercase tracking-wide text-[#66736b]">{word}</span>)}</div> : null}
        {item.resourceUrl ? <a href={item.resourceUrl} target="_blank" rel="noreferrer" className="mt-10 mr-6 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Download attached file <ArrowUpRight size={14}/></a> : null}
        {item.externalUrl && type !== "video" ? <a href={item.externalUrl} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">Open external source <ArrowUpRight size={14}/></a> : null}
      </article>
    </main>
  );
}
