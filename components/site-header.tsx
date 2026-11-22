import Link from "next/link";
import { ETSY_SHOP } from "@/lib/projects";

// Products first: Projects and the shop lead; advisory work sits behind "Work with me".
const links = [
  { href: "/projects", label: "Projects" },
  { href: ETSY_SHOP, label: "Shop", external: true },
  { href: "/book", label: "Book" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-black/50 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 font-black tracking-tight">
          Jakwoun Reid
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm text-neutral-300">
          {links.map(({ href, label, external }) =>
            external ? (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-white">
                {label}
              </a>
            ) : (
              <Link key={href} href={href} className="py-2 hover:text-white">
                {label}
              </Link>
            )
          )}
          <Link
            href="/strategy"
            className="rounded-sm border border-blue-400/40 bg-blue-400/10 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-blue-400 transition-colors hover:bg-blue-400/20"
          >
            Work with me
          </Link>
        </nav>
      </div>
    </header>
  );
}
