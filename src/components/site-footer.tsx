import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#10261f] py-10 text-white">
      <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Link href="/" className="display text-2xl">Prince Chinedu Mmom</Link>
          <p className="mt-2 text-xs text-[#b6c5bb]">Academic · Researcher · Public Leader</p>
          <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#d0d9d2]" aria-label="Footer navigation">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </div>
        <div className="text-xs leading-6 text-[#b6c5bb] md:text-right">
          <p>© {new Date().getFullYear()} Professor Prince Chinedu Mmom.</p>
          <p>Professional information published subject to verification and approval.</p>
        </div>
      </div>
    </footer>
  );
}
