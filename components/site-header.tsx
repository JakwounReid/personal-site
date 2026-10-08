import Link from "next/link";

// Projects and SiteCheck live in the homepage footer, not the nav.
const links = [
  { href: "/strategy", label: "Strategy" },
  { href: "/career-strategy", label: "Career" },
  { href: "/book", label: "Book" },
  { href: "/sites", label: "Sites" },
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
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="py-2 hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
