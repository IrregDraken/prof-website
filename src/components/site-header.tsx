import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Research", "/research"],
  ["Publications", "/publications"],
  ["Engagements", "/engagements"],
  ["Media", "/media"],
  ["Recognition", "/recognition"]
];

export function SiteHeader() {
  return (
    <header className="border-b border-[#e9ebe6] bg-white">
      <div className="container flex h-[82px] items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="display text-[19px] text-[#17372c]">Prince Chinedu Mmom</span>
          <span className="mt-1 text-[9px] uppercase tracking-[.2em] text-[#7a847d]">Academic · Researcher · Public Leader</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="hidden border border-[#cbd2cb] px-4 py-3 text-[11px] tracking-wide text-[#17372c] sm:inline-flex">CONTACT</Link>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none border border-[#dfe4de] px-3 py-2 text-xs">MENU</summary>
          <nav className="absolute right-0 top-11 z-20 flex min-w-48 flex-col gap-4 border border-[#e5e7e1] bg-white p-5 shadow-lg">
            {links.map(([label, href]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}
            <Link className="nav-link" href="/contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
