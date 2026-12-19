import Link from "next/link";
import Image from "next/image";
import { allProjects, allPosts } from "@/lib/content";
import Subscribe from "@/components/subscribe";
import GtagLink from "@/components/gtag-link";
import { ArrowIcon } from "@/components/ui";
import { clarityCall, INTEREST } from "@/lib/booking";

// Free 15-minute clarity call is the one entry point. Prices are deliberately absent
// site-wide; scope and cost get set on the call.
const CLARITY_URL = clarityCall(INTEREST.unsure);
const FACILITATION_URL = clarityCall(INTEREST.facilitation);

// Set once the Etsy listing is live; the product card only renders with a URL.
const CAREER_RESET_URL: string | null = null;
const PLANNED_PATHWAY_URL = "https://plannedpathway.com";

export const metadata = {
  title: "Jakwoun Reid — AI Chief of Staff Setup & Career Strategy",
  description:
    "I help coaches and consultants run their AI like a small team, and help career changers build a strategy instead of guessing. Engineer and technology facilitator in Milwaukee.",
  alternates: { canonical: "https://jakwoun.me" },
};

// What I offer. Each links to its own page or straight to the clarity call.
const offers = [
  {
    eyebrow: "For coaches & consultants",
    title: "AI Chief of Staff",
    body: "Run your AI like a small team. We decide what it owns and what stays with you, set it up in tools you already use, and you leave with a ten-minute weekly routine.",
    href: "/chief-of-staff",
    cta: "See how it works",
    featured: true,
    external: false,
  },
  {
    eyebrow: "For career changers",
    title: "Career Strategy",
    body: "A live session or a written roadmap for your next move. You leave with positioning, target roles and what to fix first.",
    href: "/career-strategy",
    cta: "See career strategy",
    featured: false,
    external: false,
  },
  {
    eyebrow: "For programs & teams",
    title: "Workshops & Facilitation",
    body: "Hands-on technology and AI sessions for adult learners and small teams, from the facilitator who teaches them at i.c.stars.",
    href: FACILITATION_URL,
    cta: "Talk about a session",
    featured: false,
    external: true,
  },
];

const products = [
  ...(CAREER_RESET_URL
    ? [{
        title: "2027 Career Reset",
        body: "A 17-page year-end career audit and 90-day plan, built from the book's exercises. Print, iPad and e-ink.",
        href: CAREER_RESET_URL,
        cta: "Get it on Etsy",
      }]
    : []),
  {
    title: "You Don't Need a Traditional Path",
    body: "The free book: a ten-chapter framework for building a career without the standard credentials.",
    href: "/blog/build-your-path-ch1-you-dont-need-a-traditional-path",
    cta: "Start reading",
  },
  {
    title: "Planned Pathway Co.",
    body: "Hyperlinked planners and printables for e-ink tablets, iPad and paper.",
    href: PLANNED_PATHWAY_URL,
    cta: "Visit the shop",
  },
];

export default function Home() {
  const posts = [...allPosts]
    .sort(
      (a, b) =>
        new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    )
    .slice(0, 3);
  const projects = allProjects.slice(0, 3);

  return (
    <div className="space-y-16">
      {/* ── HERO ── */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-sm font-medium uppercase tracking-widest text-neutral-500">
              Milwaukee, WI
            </span>
            <span className="text-neutral-700">·</span>
            <Link
              href="/chief-of-staff"
              className="text-sm font-medium uppercase tracking-widest text-blue-400 transition-colors hover:text-blue-300"
            >
              AI Chief of Staff setup
            </Link>
          </div>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            Put AI to work.{" "}
            <span className="text-blue-400">Keep the decisions that matter.</span>
          </h1>
          <p className="mt-5 text-neutral-300 text-base max-w-lg">
            I help coaches, consultants and solo professionals run their AI like
            a small team: clear roles, a short leash at first, ten minutes of
            direction a week. And I help career changers build a strategy instead
            of guessing, the same way I got into tech without a degree.
          </p>
          <div className="mt-6">
            <p className="mb-3 text-sm text-neutral-400">
              Start with a free 15-minute clarity call. I&apos;ll point you to the
              right next step.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <GtagLink
                href={CLARITY_URL}
                event="booking_click"
                eventParams={{ page: "home", position: "hero", offer: "triage" }}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-blue-400 bg-blue-400 px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400"
              >
                Book a Free Clarity Call
                <ArrowIcon />
              </GtagLink>
              <Link
                href="/chief-of-staff#charter"
                className="text-sm text-blue-400 transition-colors hover:text-blue-300"
              >
                Or get the free AI Chief of Staff Charter →
              </Link>
            </div>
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
            {/* Identity line — demoted from the hero H1 but kept present. */}
            <p className="mt-4 text-center text-sm font-semibold text-neutral-300">
              Jakwoun Reid
              <span className="block text-xs font-normal text-neutral-500">
                Engineer · Technology Facilitator, i.c.stars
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

      {/* ── OFFERS ── */}
      <section>
        <p className="text-xs font-medium uppercase tracking-widest text-blue-400 mb-4">
          What I do
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {offers.map(({ eyebrow, title, body, href, cta, featured, external }) => {
            const cls = `group flex flex-col p-6 transition-colors ${
              featured
                ? "border border-blue-500/60 bg-blue-950/10 ring-1 ring-blue-500/20 hover:bg-blue-950/20"
                : "border border-neutral-700 hover:bg-neutral-900/50"
            }`;
            const inner = (
              <>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                  {eyebrow}
                </p>
                <p className="font-bold text-white text-lg">{title}</p>
                <p className="mt-2 flex-1 text-sm text-neutral-400">{body}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                  {cta}
                  <ArrowIcon />
                </span>
              </>
            );
            return external ? (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={title} href={href} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section>
        <p className="text-xs font-medium uppercase tracking-widest text-blue-400 mb-4">
          Things I make
        </p>
        <div className={`grid gap-4 ${products.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {products.map(({ title, body, href, cta }) => (
            <a
              key={title}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex flex-col border border-neutral-800 p-5 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10"
            >
              <p className="font-semibold text-white">{title}</p>
              <p className="mt-2 flex-1 text-sm text-neutral-400">{body}</p>
              <span className="mt-3 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                {cta} →
              </span>
            </a>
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

      {/* ── PROJECTS ── */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black tracking-tight">Projects</h2>
          <Link
            href="/projects"
            className="text-sm text-neutral-300 hover:text-white underline underline-offset-4"
          >
            View all
          </Link>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {projects.map((pr) => (
            <a
              key={pr.slug}
              href={pr.demo ?? pr.repo ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-neutral-800 p-5 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10"
            >
              <div className="text-sm text-neutral-400">
                {pr.stack?.join(" • ")}
              </div>
              <div className="mt-2 font-semibold">{pr.title}</div>
              <div className="mt-2 text-sm text-neutral-300">{pr.summary}</div>
            </a>
          ))}
        </div>
      </section>

      {/* ── UPDATES ── */}
      <section>
        <Subscribe />
      </section>
    </div>
  );
}
