import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#10261f] py-10 text-white">
      <div className="container flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Link href="/" className="display text-2xl">Prince Chinedu Mmom</Link>
          <p className="mt-2 text-xs text-[#b6c5bb]">Academic · Researcher · Public Leader</p>
        </div>
        <div className="text-xs leading-6 text-[#b6c5bb] md:text-right">
          <p>© {new Date().getFullYear()} Professor Prince Chinedu Mmom.</p>
          <p>Professional information published subject to verification and approval.</p>
        </div>
      </div>
    </footer>
  );
}
