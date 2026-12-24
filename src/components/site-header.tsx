import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Research", "/research"],
  ["Publications", "/publications"],
  ["Teaching", "/teaching"],
  ["Activities", "/activities"],
  ["Engagements", "/engagements"],
  ["Media", "/media"],
  ["Recognition", "/recognition"],
  ["Mentorship", "/mentorship"]
];

export function SiteHeader() {
  return (
    <header className="relative z-30 border-b border-[#e9ebe6] bg-white">
      <div className="container flex min-h-[82px] items-center justify-between gap-6 py-4">
        <Link href="/" className="flex shrink-0 flex-col">
          <span className="display text-[19px] text-[#17372c]">Prince Chinedu Mmom</span>
          <span className="mt-1 text-[9px] uppercase tracking-[.2em] text-[#7a847d]">Academic · Researcher · Public Leader</span>
        </Link>
        <nav className="hidden flex-wrap items-center justify-end gap-x-5 gap-y-3 xl:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="hidden shrink-0 border border-[#cbd2cb] px-4 py-3 text-[11px] tracking-wide text-[#17372c] sm:inline-flex">CONTACT</Link>
        <details className="relative xl:hidden">
          <summary className="cursor-pointer list-none border border-[#dfe4de] px-3 py-2 text-xs">MENU</summary>
          <nav className="absolute right-0 top-11 z-40 flex max-h-[75vh] min-w-52 flex-col gap-4 overflow-y-auto border border-[#e5e7e1] bg-white p-5 shadow-lg">
            {links.map(([label, href]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}
            <Link className="nav-link" href="/contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
