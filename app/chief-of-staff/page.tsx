import GtagLink from "@/components/gtag-link";
import CharterForm from "@/components/charter-form";
import { ArrowIcon, CheckIcon } from "@/components/ui";
import { clarityCall, INTEREST } from "@/lib/booking";

const TITLE = "AI Chief of Staff Setup for Coaches & Consultants | Jakwoun Reid";
const DESCRIPTION =
  "Run your AI like a small team. I help coaches, consultants and solo professionals decide what their AI should own, set it up in the tools they already use, and hand over a weekly routine that keeps it on track. Start with the free charter.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://jakwoun.me/chief-of-staff" },
  openGraph: {
    title: "AI Chief of Staff Setup — Jakwoun Reid",
    description: DESCRIPTION,
    url: "https://jakwoun.me/chief-of-staff",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Chief of Staff Setup — Jakwoun Reid",
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

const CLARITY_URL = clarityCall(INTEREST.aiChiefOfStaff);

const problems = [
  "You pay for ChatGPT or Claude and still start every chat from zero.",
  "Your inbox, calendar and follow-ups run through you, so the business waits on you.",
  "You've watched the AI agent videos, and you aren't sure what you'd even hand off.",
  "You tried an automation once. It sent something it shouldn't have, and you turned it off.",
];

const included = [
  {
    title: "Charter",
    body: "We decide what your AI is for, the decisions that always stay with you, and what it never touches. The part most setups skip, and the reason most of them stall.",
  },
  {
    title: "Roles",
    body: "Two to four roles, like a small team: inbox, calendar, research, content, client follow-up. Each with one job, the information it can read and what it hands back.",
  },
  {
    title: "Setup",
    body: "Built in tools you already pay for: Claude Projects, ChatGPT, your Google or Microsoft account. Standing instructions, connected accounts, tested on your real week.",
  },
  {
    title: "Weekly direction",
    body: "A ten-minute weekly routine and an earned-autonomy ladder, so you know when a role can do more on its own and when it needs a shorter leash.",
  },
];

const steps = [
  { n: "01", title: "Free clarity call", body: "15 minutes. Where your week goes, what you'd hand off first, whether this fits." },
  { n: "02", title: "Charter session", body: "We fill in the charter together: mission, roles, decisions that stay yours." },
  { n: "03", title: "Build and test", body: "I set up the roles in your tools and run them on your real work with you." },
  { n: "04", title: "Hand-off", body: "You leave running it yourself, with the weekly routine and a written guide." },
];

const notForYou = [
  "You want an AI that runs your business while you check out. This keeps you in charge.",
  "You need custom software built. This uses tools you already have.",
  "You're not willing to spend ten minutes a week giving direction.",
];

const corners = (
  <>
    <span aria-hidden className="absolute left-4 top-4 h-4 w-4 border-l border-t border-blue-500/20" />
    <span aria-hidden className="absolute right-4 top-4 h-4 w-4 border-r border-t border-blue-500/20" />
    <span aria-hidden className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-blue-500/20" />
    <span aria-hidden className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-blue-500/20" />
  </>
);

export default function ChiefOfStaffPage() {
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
          AI Chief of Staff
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
          Run your AI like a team,{" "}
          <span className="text-blue-400">not a chat window.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-neutral-400 sm:text-xl">
          For coaches, consultants and solo professionals who don&apos;t code.
          We decide what your AI should own, set it up in the tools you already
          use, and you leave with a weekly routine that keeps it on track.
        </p>
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <GtagLink
            href={CLARITY_URL}
            event="booking_click"
            eventParams={{ page: "chief-of-staff", position: "hero", offer: "chief-of-staff" }}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-blue-400 bg-blue-400 px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400"
          >
            Book a free clarity call
            <ArrowIcon />
          </GtagLink>
          <a
            href="#charter"
            className="text-sm font-medium text-neutral-400 underline-offset-4 hover:text-neutral-200 hover:underline"
          >
            Or start with the free charter →
          </a>
        </div>
        {corners}
      </section>

      {/* ── PROBLEM ── */}
      <section className="border-t border-neutral-800 bg-neutral-950/80 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Sound familiar</p>
          <h2 className="mb-8 text-3xl font-black tracking-tight text-white sm:text-4xl">
            The tools aren&apos;t the hard part. Deciding what they should do is.
          </h2>
          <ul className="space-y-4">
            {problems.map((p) => (
              <li key={p} className="flex gap-3 text-neutral-400">
                <CheckIcon className="mt-1" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-neutral-400">
            Most AI setups fail for the same reason a new hire does: nobody wrote
            down the job. Give each role a clear job, a short leash at first and
            ten minutes of direction a week, and it gets better every week instead
            of getting switched off.
          </p>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="border-t border-neutral-800 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">What you get</p>
          <h2 className="mb-10 text-3xl font-black tracking-tight text-white sm:text-4xl">
            A small team that works the way you do.
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {included.map(({ title, body }) => (
              <div key={title} className="border border-neutral-800 bg-neutral-900/50 p-6">
                <p className="font-bold text-white">{title}</p>
                <p className="mt-2 text-sm text-neutral-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="border-t border-neutral-800 bg-neutral-950/80 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">How it works</p>
          <h2 className="mb-10 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Diagnosis first. Then build. Then you run it.
          </h2>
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
            Scope and price are set on the clarity call, based on how many roles
            you need and which accounts they connect to.
          </p>
        </div>
      </section>

      {/* ── WHY ME ── */}
      <section className="border-t border-neutral-800 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Why me</p>
          <h2 className="mb-6 text-3xl font-black tracking-tight text-white sm:text-4xl">
            I teach this for a living, and I run my own business on it.
          </h2>
          <p className="text-neutral-400">
            I spent four years building enterprise software at Northwestern Mutual
            and now facilitate technology training at i.c.stars, where I teach adults
            changing careers to set up and use these same tools. My own week runs
            on a personal AI assistant I built and direct the same way: a charter,
            roles, and a weekly review. I&apos;ll set yours up in plain language,
            in tools you already pay for.
          </p>
        </div>
      </section>

      {/* ── FREE CHARTER ── */}
      <section id="charter" className="relative border-t border-neutral-800 bg-neutral-950/80 px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Free download</p>
          <h2 className="mb-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            The AI Chief of Staff Charter
          </h2>
          <p className="mb-6 text-neutral-400">
            The one-page worksheet I start every setup with: your AI&apos;s
            mission, the decisions that stay yours, role cards, the
            earned-autonomy ladder and the weekly direction questions. Fill it in
            before you connect a single tool.
          </p>
          <CharterForm position="charter-section" />
          <p className="mt-3 text-xs text-neutral-600">
            You&apos;ll also get occasional notes on running AI in a small
            business. Unsubscribe any time.
          </p>
        </div>
        {corners}
      </section>

      {/* ── NOT FOR YOU ── */}
      <section className="border-t border-neutral-800 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Honest fit check</p>
          <h2 className="mb-6 text-3xl font-black tracking-tight text-white sm:text-4xl">This isn&apos;t for you if…</h2>
          <ul className="space-y-3">
            {notForYou.map((n) => (
              <li key={n} className="text-neutral-400">— {n}</li>
            ))}
          </ul>
          <div className="mt-12">
            <GtagLink
              href={CLARITY_URL}
              event="booking_click"
              eventParams={{ page: "chief-of-staff", position: "footer", offer: "chief-of-staff" }}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-blue-400 bg-blue-400 px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400"
            >
              Book a free clarity call
              <ArrowIcon />
            </GtagLink>
          </div>
        </div>
      </section>
    </div>
  );
}
