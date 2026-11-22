// Projects shown on /projects, /projects/[slug] and the homepage.
// `group` decides the section; `state` is the badge (what a visitor can use today).
// `body` is MDX rendered on the project's own page.

export type ProjectGroup = "product" | "tool" | "teaching" | "earlier";
export type ProjectState = "Live" | "Beta" | "Building" | "Archived";
export type ProjectLink = { label: string; href: string };

export interface Project {
  slug: string;
  title: string;
  summary: string;
  group: ProjectGroup;
  state: ProjectState;
  stack?: string[];
  image?: { src: string; alt: string };
  links?: ProjectLink[];
  highlights?: string[];
  repo?: string;
  demo?: string;
  status: "draft" | "published";
  body: { raw: string };
}

export const groupLabels: Record<ProjectGroup, { eyebrow: string; title: string; intro: string }> = {
  product: {
    eyebrow: "Products",
    title: "Things you can buy or use",
    intro: "What I'm building for people on their own path: families who homeschool, people who learn on e-ink tablets, and early users of smart glasses.",
  },
  tool: {
    eyebrow: "Tools",
    title: "Tools and infrastructure",
    intro: "The systems I run my own work on. Some are public, some are just for me.",
  },
  teaching: {
    eyebrow: "Teaching",
    title: "Curriculum",
    intro: "Session materials from my work as Technology Facilitator at i.c.stars.",
  },
  earlier: {
    eyebrow: "Earlier work",
    title: "Earlier projects",
    intro: "Side projects from before. Still online, no longer maintained.",
  },
};

export const ETSY_SHOP = "https://www.etsy.com/shop/PlannedPathway";
export const PLANNED_PATHWAY_SITE = "https://plannedpathway.com";

export const allProjects: Project[] = [
  {
    slug: "planned-pathway",
    title: "Planned Pathway Co.",
    summary:
      "Hyperlinked homeschool planners and worksheet packs for e-ink tablets, iPad and paper. One TypeScript codebase renders every edition for 8 devices and checks every page before it ships.",
    group: "product",
    state: "Live",
    stack: ["TypeScript", "Playwright", "pdf.js", "Next.js", "Supabase", "Resend"],
    image: { src: "/projects/planned-pathway.jpg", alt: "The Homeschool Planner on a Boox e-ink tablet, with a printed page behind it" },
    links: [
      { label: "Shop on Etsy", href: ETSY_SHOP },
      { label: "Free sample week", href: PLANNED_PATHWAY_SITE },
    ],
    highlights: [
      "8 output formats from one codebase: Boox, reMarkable, Kindle Scribe, Supernote, iPad and Android, US Letter and A4",
      "Every PDF is checked automatically: links, tap-target sizes, page numbers, and no ink in the margins",
      "Homeschool Planner plus Geography, Hundred Chart and Science worksheet packs with answer keys",
    ],
    status: "published",
    body: {
      raw: `
Planned Pathway Co. is my planner and worksheet shop. It started with the planner I made for our own homeschool: one that works on a Boox tablet with tappable tabs, and on paper when we print.

## How it's built

Planners and worksheets are not drawn by hand. Each page is a TypeScript function that returns HTML, and Chromium (through Playwright) prints it to PDF. The same templates produce every edition:

- **E-ink tablets**: sized to each screen, with the toolbar strip kept clear and links you tap with a finger.
- **iPad and Android**: finger-sized tabs and buttons for GoodNotes, Notability and Samsung Notes.
- **Print**: US Letter and A4, page numbers, a contents page, a binding margin and no shaded areas, so it's light on ink.

What changes between devices is decided by each target's capabilities, never by copying templates. One build produces around 150 planner PDFs plus the worksheet packs.

## What gets checked

A PDF only ships if it passes the checks: every link lands on the right page, every page is reachable from the cover, tap targets meet the minimum size on tablets, page numbers print where they should, and nothing is drawn in the margins or under a device's toolbar.

## Worksheet packs

The learning packs reuse the same engine. Maps are drawn from public-domain Census and Natural Earth data, hundred charts and puzzles are generated from a seeded random number generator (so every build is identical), and every quiz page has an answer key that the worksheet links to.

![The Learning Pack: geography, math, science and puzzles](/projects/learning-packs.jpg)

## Where it's sold

On [Etsy](${ETSY_SHOP}), with a free sample week at [plannedpathway.com](${PLANNED_PATHWAY_SITE}).
`,
    },
  },
  {
    slug: "eyedentify",
    title: "Eyedentify",
    summary:
      "A foraging app for Mentra Live smart glasses. Press the button while looking at a plant: it identifies the species, says the name out loud and saves the find to a map.",
    group: "product",
    state: "Beta",
    stack: ["TypeScript", "Bun", "Hono", "Supabase", "PostGIS", "Pl@ntNet", "Claude API"],
    highlights: [
      "Button press → photo → species name spoken in the glasses",
      "Finds saved with location and shown as photo pins on a map in the phone app",
      "AI notes on edible parts, cautions and look-alikes, clearly labeled as unverified",
    ],
    status: "published",
    body: {
      raw: `
Eyedentify is an app for Mentra Live smart glasses that identifies plants hands-free and keeps a map of what you find.

## How it works

1. Press the glasses button while looking at a plant.
2. The glasses take a photo and the app identifies it with Pl@ntNet.
3. The species name is spoken back to you. Press again to save the find with its location.
4. Saved finds show up as photo pins on a map in the Mentra phone app, with notes on edible parts, cautions and toxic look-alikes. Those notes are AI-generated and labeled unverified, because foraging decisions shouldn't rest on them.

## How it's built

The app runs as a Mentra miniapp on the phone. It never calls the API directly: requests go through Mentra's signed session, and a small Hono API on Vercel verifies the token, calls Pl@ntNet and Claude, and stores finds in Supabase with PostGIS. Finds stay private by default; a public map will be opt-in.

## Status

Five of six build stages are done and it's in testing on my own glasses. Next: voice commands and the opt-in public map.
`,
    },
  },
  {
    slug: "homebase",
    title: "homebase",
    summary:
      "My private AI assistant and personal infrastructure: one locked-down VPS and one assistant with long-term memory, built to follow me across phone, watch, e-ink tablet and glasses.",
    group: "tool",
    state: "Building",
    stack: ["TypeScript", "Coolify", "Tailscale", "LiteLLM", "n8n", "Postgres", "MCP"],
    highlights: [
      "Built to reach one assistant from Android, Wear OS, Boox and Mentra Live (device apps in progress)",
      "Hybrid-search memory with weekly consolidation and review",
      "Locked down: SSH only over Tailscale, a security audit script, no secrets in the repo",
    ],
    status: "published",
    body: {
      raw: `
homebase is the infrastructure I run my own work on: a single VPS with Coolify, and a private assistant that I can reach from my phone, watch, e-ink tablet and smart glasses.

## What it does

- **Assistant core**: one assistant with access to my tools and processes, through MCP servers and a model gateway (LiteLLM).
- **Memory**: hybrid search over notes and conversations, episodes, extracted facts and a weekly consolidation and review.
- **Devices**: apps for Android, Wear OS, Boox and Mentra Live are next.

## Security first

SSH is open only over Tailscale, the reverse proxy publishes on localhost only, a security audit runs against the box, and production secrets live in environment variables, never in the repo.

## What's next

A product starter template, so any new idea gets a landing page, waitlist, billing and analytics in an afternoon.
`,
    },
  },
  {
    slug: "site-check",
    title: "SiteCheck",
    summary:
      "Free instant website audit: performance, SEO and mobile scores, Core Web Vitals, the top three fixes, and an emailed report.",
    group: "tool",
    state: "Live",
    stack: ["TypeScript", "Cloudflare Workers", "Hono", "Workers KV", "PageSpeed API", "Resend"],
    links: [{ label: "Try SiteCheck", href: "https://sitecheck.jakwoun.me" }],
    repo: "https://github.com/JakwounReid/site-check",
    demo: "https://sitecheck.jakwoun.me",
    status: "published",
    body: {
      raw: `
SiteCheck is a free website audit. Paste a URL and get performance, SEO and mobile scores from Google PageSpeed Insights, Core Web Vitals with pass/fail benchmarks, basic SEO checks and the three biggest fixes, plus an emailed report.

It runs on Cloudflare Workers with Hono, serves its static front end from the edge, and rate-limits with Workers KV. I moved it off Vercel when an in-memory rate limiter turned out not to work across serverless instances; the [write-up is on the blog](/blog/why-my-rate-limiter-was-broken-on-vercel).
`,
    },
  },
  {
    slug: "content-pipeline",
    title: "Content pipeline",
    summary:
      "A self-hosted weekly batch that researches a topic, drafts platform-specific posts with the Claude API, builds images and schedules drafts for review.",
    group: "tool",
    state: "Live",
    stack: ["Node.js", "Fastify", "n8n", "Postiz", "Claude API", "Python"],
    repo: "https://github.com/JakwounReid/the-travel-architect",
    status: "published",
    body: {
      raw: `
A weekly content system that runs on my own server. Pick a product or topic, and the pipeline researches what has performed well, drafts copy for each platform with the Claude API, builds carousel images, and pushes drafts to a self-hosted Postiz scheduler for review. n8n orchestrates the steps.

I wrote about [how I automated it](/blog/how-i-automated-my-content-pipeline).
`,
    },
  },
  {
    slug: "tech-foundations",
    title: "Tech Foundations",
    summary:
      "Session materials for the i.c.stars 14-week Tech Foundations track. I taught all 27 sessions to the current cohort, from Git and SQL to Docker and AI integration.",
    group: "teaching",
    state: "Live",
    stack: ["JavaScript", "SQL / T-SQL", "Git", "GitHub Pages", "Docker"],
    links: [{ label: "Course notebook", href: "https://icstars-milwaukee.github.io/tech-foundations/" }],
    highlights: [
      "27 sessions across weeks 1–12 for a 10-intern cohort",
      "Git for Teams conflict lab, a fill-in-the-blank Scripting 101 track and Geek Week SQL prep",
      "A public notebook site with a Cornell-style guide for each lesson",
    ],
    status: "published",
    body: {
      raw: `
I'm the Technology Facilitator at i.c.stars Milwaukee, the program I came through myself. For the current cohort I taught all 27 sessions of the Tech Foundations track:

- **Setup and security**: device setup, CLI tooling, password managers and MFA
- **Building as a team**: the SDLC, Git for Teams, testing, demo engineering
- **Data**: SQL basics, joins and aggregates, data modeling, working with messy files
- **Programming**: control flow, functions and debugging, APIs, Docker deployment
- **AI**: fundamentals and integrating AI into client projects
- **Career**: portfolio publishing and technical packaging

Materials live in the program's GitHub organization: a public course notebook with a guide for every lesson, a Git conflict lab, a fill-in-the-blank Scripting 101 track where interns look up built-in functions themselves, and setup scripts for Geek Week.
`,
    },
  },
  {
    slug: "linkedin-influencer-analyzer",
    title: "LinkedIn Influencer Analyzer",
    summary: "A tool to reverse-engineer top LinkedIn creators and see what drives engagement.",
    group: "earlier",
    state: "Archived",
    stack: ["Next.js", "TypeScript", "Postgres"],
    repo: "https://github.com/JakwounReid/linkedin-influencer-analyzer",
    demo: "https://linkedin-influencer-analyzer.vercel.app",
    status: "published",
    body: { raw: "A tool to reverse-engineer top LinkedIn creators and see what drives engagement." },
  },
  {
    slug: "side-gig-stats-central",
    title: "Gig Dash",
    summary: "A dashboard for tracking earnings and hours across side gigs.",
    group: "earlier",
    state: "Archived",
    stack: ["React", "TypeScript", "Vite", "shadcn/ui"],
    repo: "https://github.com/JakwounReid/side-gig-stats-central",
    demo: "https://side-gig-stats-central.vercel.app",
    status: "published",
    body: { raw: "A dashboard for tracking earnings and hours across side gigs." },
  },
  {
    slug: "travel-architect",
    title: "The Travel Architect",
    summary: "Relocation guides for Milwaukee and Puerto Rico, with an automated content engine behind them.",
    group: "earlier",
    state: "Archived",
    stack: ["Next.js", "Node.js", "Google Places API", "Notion API"],
    demo: "https://jakwoun.me/thetravelarchitect",
    status: "published",
    body: { raw: "Relocation guides for Milwaukee and Puerto Rico, with an automated content engine behind them." },
  },
];

export const projectsIn = (group: ProjectGroup) =>
  allProjects.filter((p) => p.group === group && p.status === "published");

/** Where a project card links: its own page if it has more to say, otherwise its live link. */
export const projectHref = (p: Project) =>
  p.group === "earlier" ? p.demo ?? p.repo ?? `/projects/${p.slug}` : `/projects/${p.slug}`;
