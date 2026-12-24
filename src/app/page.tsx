import Link from "next/link";
import { ArrowDownRight, ArrowRight, BookOpen, Globe2, Leaf, Mic2 } from "lucide-react";

const focusAreas = [
  { number: "01", title: "Environmental Management", text: "Research and policy perspectives on environmental systems, management and sustainable development." },
  { number: "02", title: "Climate & Sustainability", text: "Exploring the relationships between climate, communities, planning and long-term resilience." },
  { number: "03", title: "Urban & Regional Development", text: "Understanding the changing spaces, institutions and decisions that shape communities." }
];

const pathways = [
  { icon: BookOpen, title: "Academic works", text: "Explore publications, research outputs and scholarly contributions.", href: "/publications", label: "Explore publications" },
  { icon: Globe2, title: "Research", text: "Discover research interests, themes and selected projects.", href: "/research", label: "Explore research" },
  { icon: Mic2, title: "Engagements", text: "Follow conferences, lectures, public activities and media appearances.", href: "/engagements", label: "View engagements" }
];

export default function HomePage() {
  return (
    <main>
      <header className="border-b border-[#e9ebe6] bg-white">
        <div className="container flex h-[82px] items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="display text-[19px] text-[#17372c]">Prince Chinedu Mmom</span>
            <span className="mt-1 text-[9px] uppercase tracking-[.2em] text-[#7a847d]">Academic · Researcher · Public Leader</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            <Link className="nav-link" href="/about">About</Link>
            <Link className="nav-link" href="/research">Research</Link>
            <Link className="nav-link" href="/publications">Publications</Link>
            <Link className="nav-link" href="/engagements">Engagements</Link>
            <Link className="nav-link" href="/recognition">Recognition</Link>
          </nav>
          <Link href="/contact" className="hidden border border-[#cbd2cb] px-4 py-3 text-[11px] tracking-wide text-[#17372c] sm:inline-flex">CONTACT</Link>
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none border border-[#dfe4de] px-3 py-2 text-xs">MENU</summary>
            <nav className="absolute right-0 top-11 z-20 flex min-w-48 flex-col gap-4 border border-[#e5e7e1] bg-white p-5 shadow-lg">
              {["About", "Research", "Publications", "Engagements", "Recognition", "Contact"].map((item) => <Link key={item} className="nav-link" href={`/${item.toLowerCase()}`}>{item}</Link>)}
            </nav>
          </details>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#f7f6f1]">
        <div className="container grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.12fr_.88fr] lg:py-24">
          <div className="max-w-[660px]">
            <p className="eyebrow mb-7">Academic work · Research · Public engagement</p>
            <h1 className="display max-w-[680px] text-[clamp(3.4rem,7vw,6.6rem)] leading-[.99] text-[#17372c]">
              Ideas that inform. Work that makes an impact.
            </h1>
            <p className="mt-8 max-w-[520px] text-[15px] leading-8 text-[#68736c]">
              The professional platform of Professor Prince Chinedu Mmom, bringing together academic interests, research, scholarly work and public engagement.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/about" className="button-primary">Discover the profile <ArrowRight size={15} /></Link>
              <Link href="/publications" className="button-outline">Explore academic works</Link>
            </div>
            <div className="mt-16 flex items-center gap-4 text-[10px] uppercase tracking-[.17em] text-[#7b857e]">
              <span className="h-px w-10 bg-[#b59a61]" /> Independent academic and professional platform
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="absolute -right-5 -top-5 h-full w-full border border-[#c9c1a9]" />
            <div className="relative flex aspect-[4/5] items-center justify-center bg-[#e7e9e2] p-10 text-center">
              <div>
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#b6c0b5] text-[#6e7c70]"><span className="display text-3xl">PM</span></div>
                <p className="eyebrow !text-[#788579]">Portrait to be supplied</p>
                <p className="display mt-3 text-2xl text-[#17372c]">Professor Prince Chinedu Mmom</p>
                <p className="mt-2 text-xs text-[#778179]">Approved professional photograph required</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#17372c] px-6 py-5 text-white">
              <p className="eyebrow !text-[#d1bd8c]">A platform for</p>
              <p className="display mt-1 text-xl">Knowledge & service</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container grid gap-10 py-16 md:grid-cols-[.7fr_1.3fr] md:items-start">
        <p className="eyebrow pt-2">A professional overview</p>
        <div>
          <p className="display max-w-[800px] text-3xl leading-[1.35] text-[#263c31] md:text-[40px]">
            A connected view of scholarship, environmental thinking and public life.
          </p>
          <p className="mt-6 max-w-[680px] text-sm leading-7 text-[#68736c]">
            This platform is being organised as a clear, verifiable record of professional experience, academic contributions, research interests and engagements. Detailed biographical and career information will be published following content verification.
          </p>
          <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">More about the professor <ArrowDownRight size={15} /></Link>
        </div>
      </section>

      <section className="section-pad bg-[#17372c] text-white">
        <div className="container">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow !text-[#d1bd8c]">Areas of focus</p><h2 className="display mt-4 text-4xl md:text-5xl">Questions worth working on.</h2></div>
            <p className="max-w-[330px] text-sm leading-7 text-[#c1cec5]">Research themes will be refined against verified academic records and current work.</p>
          </div>
          <div className="grid gap-0 md:grid-cols-3">
            {focusAreas.map((area) => <article key={area.number} className="border-t border-[#587064] py-8 md:px-7 md:first:pl-0 md:last:pr-0">
              <span className="text-xs tracking-[.18em] text-[#c8b27e]">{area.number}</span>
              <h3 className="display mt-8 text-2xl">{area.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#c1cec5]">{area.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <p className="eyebrow">Explore the platform</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <h2 className="display max-w-[620px] text-4xl leading-tight text-[#17372c] md:text-5xl">A living record of work, ideas and engagement.</h2>
            <span className="text-xs text-[#7a847d]">More sections will be populated through the owner-managed CMS.</span>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {pathways.map(({ icon: Icon, ...item }) => <article key={item.title} className="card-line pt-6">
              <Icon size={22} strokeWidth={1.4} className="text-[#9b8554]" />
              <h3 className="display mt-8 text-2xl text-[#17372c]">{item.title}</h3>
              <p className="mt-3 min-h-[56px] text-sm leading-7 text-[#68736c]">{item.text}</p>
              <Link href={item.href} className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#17372c]">{item.label} <ArrowRight size={14}/></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f6f1] py-20">
        <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div><p className="eyebrow">Connect & collaborate</p><h2 className="display mt-4 max-w-[650px] text-4xl leading-tight text-[#17372c] md:text-5xl">For academic exchange and professional enquiries.</h2></div>
          <Link href="/contact" className="button-primary shrink-0">Get in touch <ArrowRight size={15}/></Link>
        </div>
      </section>

      <footer className="bg-[#10261f] py-10 text-white">
        <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="display text-2xl">Prince Chinedu Mmom</p><p className="mt-2 text-xs text-[#b6c5bb]">Academic · Researcher · Public Leader</p></div>
          <div className="text-xs leading-6 text-[#b6c5bb] md:text-right"><p>© {new Date().getFullYear()} Professor Prince Chinedu Mmom.</p><p>Professional information published subject to verification and approval.</p></div>
        </div>
      </footer>
    </main>
  );
}
