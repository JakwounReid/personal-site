import Link from "next/link";
import Image from "next/image";
import { allPosts } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";
import { allProjects, ETSY_SHOP } from "@/lib/projects";
import Subscribe from "@/components/subscribe";
import GtagLink from "@/components/gtag-link";
import { ArrowIcon } from "@/components/ui";
import { clarityCall, INTEREST } from "@/lib/booking";

// Products first: what I'm building leads; advisory work is one strip near the end.
// Prices stay off the site — strategy work is scoped on the free clarity call.
const CLARITY_URL = clarityCall(INTEREST.unsure);
const SITECHECK_URL = "https://sitecheck.jakwoun.me";

const TITLE = "Jakwoun Reid — Planners, apps and tools for people on their own path";
const DESCRIPTION =
  "Hyperlinked planners and worksheets for homeschool families, a plant-ID app for smart glasses, and a free book for career changers. Built in Milwaukee by Jakwoun Reid.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://jakwoun.me",
    siteName: "Jakwoun Reid",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

const bySlug = (slug: string) => allProjects.find((p) => p.slug === slug)!;
const featured = ["planned-pathway", "eyedentify"].map(bySlug);
const workbench = ["homebase", "site-check", "tech-foundations"].map(bySlug);

export default function Home() {
  const posts = [...allPosts]
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-16">
      {/* ── HERO ── */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-widest">
            <span className="text-neutral-500">Milwaukee, WI</span>
            <span className="mx-2 text-neutral-700">·</span>
            <span className="text-blue-400">Build Your Path</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            I build planners, apps and tools for people{" "}
            <span className="text-blue-400">on their own path.</span>
          </h1>
          <p className="mt-5 text-neutral-300 text-base max-w-lg">
            Hyperlinked planners for homeschool families, a plant-ID app for smart
            glasses, and a free book for career changers. I came into tech without a
            CS degree, spent four years engineering payments at Northwestern Mutual,
            and now teach the next cohort at i.c.stars.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <GtagLink
              href={ETSY_SHOP}
              event="shop_click"
              eventParams={{ page: "home", position: "hero", product: "planned-pathway" }}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-blue-400 bg-blue-400 px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400"
            >
              Shop Planned Pathway
              <ArrowIcon />
            </GtagLink>
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 border border-neutral-600 bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 hover:border-blue-400 hover:text-blue-400"
            >
              Get the free book
              <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <Image
              src="/profile-jakwoun.jpg"
              alt="Jakwoun Reid"
              width={300}
              height={300}
              className="rounded-2xl shadow-lg"
              priority
            />
            <p className="mt-4 text-center text-sm font-semibold text-neutral-300">
              Jakwoun Reid
              <span className="block text-xs font-normal text-neutral-500">
                Builder · Engineer · Educator
              </span>
            </p>
            <div className="mt-4 flex justify-center gap-4 flex-wrap">
              <Link
                href="https://www.linkedin.com/in/jakwounreid/"
                target="_blank"
                className="p-2 -m-2 text-neutral-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </Link>
              <Link
                href="https://www.youtube.com/@jakwounreid"
                target="_blank"
                className="p-2 -m-2 text-neutral-400 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </Link>
              <Link
                href="https://contra.com/jakwoun_reid_fs9ndm0n/work?r=jakwoun_reid_fs9ndm0n"
                target="_blank"
                className="p-2 -m-2 text-neutral-400 hover:text-white transition-colors text-sm font-medium"
                aria-label="Contra"
              >
                Contra
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT I'M BUILDING ── */}
      <section>
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">What I&apos;m building</p>
        <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">Products</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} size="lg" />
          ))}
          <Link
            href="/book"
            className="group flex flex-col border border-neutral-800 bg-neutral-900/50 p-6 transition-colors hover:border-blue-500/40 hover:bg-blue-950/10"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-sm border border-blue-400/40 bg-blue-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-blue-400">
                Free
              </span>
              <span className="text-xs text-neutral-500">Book · PDF by email</span>
            </div>
            <p className="mt-3 text-xl font-bold text-white">The Career Switcher&apos;s Framework</p>
            <p className="mt-2 flex-1 text-sm text-neutral-400">
              You don&apos;t need a traditional path. You need a clear one. The sequence
              that matters when you&apos;re coming into tech from outside the industry.
            </p>
            <span className="mt-4 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
              Get the free book →
            </span>
          </Link>
        </div>
      </section>

      {/* ── WORKBENCH ── */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Also on the workbench</p>
            <h2 className="text-2xl font-black tracking-tight text-white">Tools and teaching</h2>
          </div>
          <Link href="/projects" className="shrink-0 text-sm text-neutral-300 underline underline-offset-4 hover:text-white">
            All projects
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {workbench.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* ── LATEST BLOG POSTS ── */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black tracking-tight">Latest posts</h2>
          <Link
            href="/blog"
            className="text-sm text-neutral-300 hover:text-white underline underline-offset-4"
          >
            View all
          </Link>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="border border-neutral-800 p-5 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10"
            >
              <div className="text-sm text-neutral-400">
                {new Date(p.publishDate).toLocaleDateString()}
              </div>
              <div className="mt-2 font-semibold">{p.title}</div>
              <div className="mt-2 text-sm text-neutral-300">{p.summary}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── WORK WITH ME ── */}
      <section className="flex flex-col gap-5 border border-neutral-800 p-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">Work with me</p>
          <p className="text-neutral-300">
            I also do strategy sessions for founders and career changers: what matters,
            what to fix first, and what to build.{" "}
            <Link href="/strategy" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">Business</Link>
            {" · "}
            <Link href="/career-strategy" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">Career</Link>
          </p>
        </div>
        <GtagLink
          href={CLARITY_URL}
          event="booking_click"
          eventParams={{ page: "home", position: "work-with-me", offer: "triage" }}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center gap-2 border border-neutral-600 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-blue-400 hover:text-blue-400"
        >
          Free 15-minute call
          <ArrowIcon />
        </GtagLink>
      </section>

      {/* ── UPDATES ── */}
      <section>
        <Subscribe />
      </section>

      {/* ── FOOTER ── */}
      <footer className="flex flex-col items-center gap-4 border-t border-neutral-800 pt-8 text-center sm:flex-row sm:justify-between">
        <nav className="flex flex-wrap justify-center gap-6 text-sm text-neutral-500">
          <Link href="/projects" className="transition-colors hover:text-neutral-300">
            Projects
          </Link>
          <a href={ETSY_SHOP} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-neutral-300">
            Shop
          </a>
          <Link href="/strategy" className="transition-colors hover:text-neutral-300">
            Work with me
          </Link>
          <GtagLink
            href={SITECHECK_URL}
            event="sitecheck_click"
            eventParams={{ page: "home", position: "footer" }}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-neutral-300"
          >
            SiteCheck
          </GtagLink>
        </nav>
        <p className="text-xs text-neutral-700">
          © {new Date().getFullYear()} Jakwoun Reid
        </p>
      </footer>
    </div>
  );
}
