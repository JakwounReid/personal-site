import Link from "next/link";
import Image from "next/image";
import GtagLink from "@/components/gtag-link";
import FooterSignup from "@/components/footer-signup";
import { ArrowIcon, CheckIcon } from "@/components/ui";
import { clarityCall, INTEREST } from "@/lib/booking";

const TITLE = "Workshops & Speaking on AI, Learning and Career Change | Jakwoun Reid";
const OG_TITLE = "Workshops & Speaking | Jakwoun Reid";
const DESCRIPTION =
  "Hands-on workshops and talks for training programs, nonprofits and small teams: teaching with AI, putting AI to work with clear limits, and building a career without the traditional path. Based in Milwaukee, also live online.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://jakwoun.me/workshops" },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: "https://jakwoun.me/workshops",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

const BOOKING_URL = clarityCall(INTEREST.facilitation);

// Each session works as a hands-on workshop or a shorter talk. `question` is the
// talk version's hook.
const sessions = [
  {
    audience: "For training programs & educators",
    title: "Teaching With AI Without Skipping the Learning",
    question: "When should a beginner be allowed to use AI?",
    body: "AI can explain a concept or do the thinking for you. Beginners can't always tell which one just happened. We work through where AI helps, where it hides a gap, and what rules to set before class starts.",
    leaveWith: [
      "A simple AI-use policy for your own course",
      "One of your exercises, redesigned so learners still do the thinking",
      "Questions that show whether someone understands their own answer",
    ],
  },
  {
    audience: "For nonprofits & small teams",
    title: "Give AI a Job Description",
    question: "What would you never hand to AI?",
    body: "Most teams learn the tools before they decide what the tools are for. We start with the work: what AI should own, what stays with a person, and what it never touches.",
    leaveWith: [
      "A one-page AI charter for your team, filled in",
      "One real task tested in the room",
      "A ten-minute weekly routine to keep it on track",
    ],
  },
  {
    audience: "For career changers & alumni groups",
    title: "You Don't Need a Traditional Path. You Need a Strategy.",
    question: "What does \"learn to code\" leave out?",
    body: "Built from the exercises in my book. I went from a workforce program to engineering at a Fortune 100 company without a CS degree. This is the strategy part, made practical.",
    leaveWith: [
      "A clear way to tell your story, with your past work as a strength",
      "Target roles you can compete for now",
      "A 90-day plan with the first step already picked",
    ],
  },
];

const formats = [
  { title: "Talk", length: "30–45 minutes", body: "One idea, real examples and time for questions. Good for conferences, meetups and commencements." },
  { title: "Workshop", length: "60–90 minutes", body: "People do the work in the room and leave with something finished." },
  { title: "Series", length: "2–4 sessions", body: "Time to practice between sessions, bring back what broke and fix it together." },
];

const steps = [
  { n: "01", title: "Free 15-minute call", body: "Who's in the room, what they need and whether I'm the right fit." },
  { n: "02", title: "Session outline", body: "You get a one-page outline with the goal, the activities and what people leave with." },
  { n: "03", title: "The session", body: "Plain language and hands-on work. Nobody needs a technical background." },
  { n: "04", title: "Materials", body: "Your group keeps the worksheets so the work carries on without me." },
];

const primaryCta =
  "group inline-flex items-center gap-2 border border-blue-400 bg-blue-400 px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400";
const eyebrow = "mb-3 text-xs font-medium uppercase tracking-widest text-blue-400";
const h2 = "text-3xl font-black tracking-tight text-white sm:text-4xl";

function BookingLink({ position, children }: { position: string; children: React.ReactNode }) {
  return (
    <GtagLink
      href={BOOKING_URL}
      event="booking_click"
      eventParams={{ page: "workshops", position, offer: "workshops" }}
      target="_blank"
      rel="noopener noreferrer"
      className={primaryCta}
    >
      {children}
      <ArrowIcon />
    </GtagLink>
  );
}

const corners = (
  <>
    <span aria-hidden className="absolute left-4 top-4 h-4 w-4 border-l border-t border-blue-500/20" />
    <span aria-hidden className="absolute right-4 top-4 h-4 w-4 border-r border-t border-blue-500/20" />
    <span aria-hidden className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-blue-500/20" />
    <span aria-hidden className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-blue-500/20" />
  </>
);

export default function WorkshopsPage() {
  return (
    <div className="relative -mx-4 -mt-10 overflow-x-hidden">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── HERO ── */}
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 py-28 text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/30 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-blue-400">
          Workshops &amp; Speaking
        </p>
        <h1 className="mx-auto max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
          People can learn hard things.{" "}
          <span className="text-blue-400">AI changes how we teach them.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-neutral-400 sm:text-xl">
          Hands-on workshops and talks for training programs, nonprofits and
          small teams, from an engineer who learned tech without a CS degree and
          now teaches it to adults changing careers.
        </p>
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <BookingLink position="hero">Talk about a session</BookingLink>
          <a
            href="#sessions"
            className="text-sm font-medium text-neutral-400 underline-offset-4 hover:text-neutral-200 hover:underline"
          >
            See the sessions ↓
          </a>
        </div>
        <p className="mt-8 text-sm text-neutral-500">In person around Milwaukee, or live online.</p>
        {corners}
      </section>

      {/* ── SESSIONS ── */}
      <section id="sessions" className="scroll-mt-16 border-t border-neutral-800 bg-neutral-950/80 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className={eyebrow}>Sessions</p>
          <h2 className={`${h2} mb-4`}>Three sessions, each a workshop or a talk.</h2>
          <p className="mb-10 max-w-2xl text-neutral-400">
            I adjust the examples to your group. Every workshop ends with
            something people made, not a slide deck they&apos;ll forget.
          </p>
          <div className="space-y-6">
            {sessions.map(({ audience, title, question, body, leaveWith }) => (
              <div key={title} className="grid gap-8 border border-neutral-800 bg-neutral-900/50 p-6 md:grid-cols-2 md:p-8">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">{audience}</p>
                  <h3 className="text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">{body}</p>
                  <p className="mt-5 border-l-2 border-blue-500/40 pl-4 text-sm text-neutral-300">
                    <span className="block text-xs text-neutral-500">The question it answers</span>
                    {question}
                  </p>
                </div>
                <div>
                  <p className="mb-3 text-sm font-bold text-white">People leave with</p>
                  <ul className="space-y-3">
                    {leaveWith.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-neutral-400">
                        <CheckIcon className="mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMATS ── */}
      <section className="border-t border-neutral-800 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className={eyebrow}>Formats</p>
          <h2 className={`${h2} mb-10`}>Pick what fits your calendar.</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {formats.map(({ title, length, body }) => (
              <div key={title} className="border border-neutral-800 bg-neutral-900/50 p-6">
                <p className="font-bold text-white">{title}</p>
                <p className="mt-1 text-sm text-blue-400">{length}</p>
                <p className="mt-3 text-sm text-neutral-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="border-t border-neutral-800 bg-neutral-950/80 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className={eyebrow}>Who&apos;s teaching</p>
          <h2 className={`${h2} mb-8`}>I&apos;ve sat on both sides of the room.</h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <Image
              src="/headshot-jakwoun.jpg"
              alt="Jakwoun Reid"
              width={160}
              height={160}
              className="h-40 w-40 shrink-0 rounded-2xl object-cover shadow-lg"
            />
            <div className="space-y-4 text-neutral-300">
              <p>
                I came into tech through i.c.stars, a workforce program in
                Milwaukee, and spent four years building payment software at
                Northwestern Mutual. Then I went back to teach.
              </p>
              <p>
                In 2026 I taught all 27 Tech Foundations sessions to an
                i.c.stars cohort: SQL, JavaScript, Git and working with AI. I
                also wrote{" "}
                <Link href="/book" className="text-blue-400 underline-offset-4 hover:underline">
                  You Don&apos;t Need a Traditional Path
                </Link>
                , a free book on building a career without the standard
                credentials.
              </p>
              <p className="text-sm text-neutral-500">
                These sessions are my independent work. They aren&apos;t offered
                by or on behalf of i.c.stars.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="border-t border-neutral-800 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className={eyebrow}>How it works</p>
          <h2 className={`${h2} mb-10`}>From first call to finished session.</h2>
          <div className="grid gap-px overflow-hidden border border-neutral-800 bg-neutral-800 sm:grid-cols-2 md:grid-cols-4">
            {steps.map(({ n, title, body }) => (
              <div key={n} className="bg-neutral-950 p-5">
                <span className="font-mono text-sm font-black text-blue-400/50">{n}</span>
                <p className="mt-1 font-bold text-white">{title}</p>
                <p className="mt-1 text-sm text-neutral-400">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-neutral-500">
            Scope and price depend on the format, the group size and how much I
            tailor it. We settle both after the call.
          </p>
        </div>
      </section>

      {/* ── CLOSE ── */}
      <section className="relative border-t border-neutral-800 bg-neutral-950/80 px-6 py-24 text-center">
        <h2 className={`${h2} mx-auto max-w-2xl`}>Have a group in mind?</h2>
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">
          Tell me who they are and what they&apos;re stuck on. If I&apos;m not
          the right person, I&apos;ll say so.
        </p>
        <div className="mt-8">
          <BookingLink position="footer">Book a free 15-minute call</BookingLink>
        </div>
        <p className="mt-6 text-sm">
          <Link href="/blog" className="text-blue-400 underline-offset-4 hover:underline">
            Or read my writing first →
          </Link>
        </p>
        {corners}
      </section>

      <footer className="border-t border-neutral-800 px-6 py-10">
        <div className="mx-auto max-w-3xl">
          <FooterSignup />
          <p className="mt-8 text-xs text-neutral-500">© {new Date().getFullYear()} Jakwoun Reid</p>
        </div>
      </footer>
    </div>
  );
}
