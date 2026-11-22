import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Prose } from "@/components/prose";
import { StateBadge } from "@/components/project-card";
import { allProjects } from "@/lib/projects";

export async function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const proj = allProjects.find((p) => p.slug === params.slug);
  if (!proj) return {};
  return {
    title: proj.title,
    description: proj.summary,
    openGraph: proj.image ? { images: [{ url: proj.image.src }] } : undefined,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const proj = allProjects.find((p) => p.slug === params.slug);
  if (!proj) return notFound();
  const links = [
    ...(proj.links ?? []),
    ...(proj.demo && !proj.links?.some((l) => l.href === proj.demo) ? [{ label: "Live site", href: proj.demo }] : []),
    ...(proj.repo ? [{ label: "Code on GitHub", href: proj.repo }] : []),
  ];
  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/projects" className="text-sm text-neutral-400 hover:text-white">
        ← All projects
      </Link>
      <div className="mt-6 flex items-center gap-3">
        <StateBadge state={proj.state} />
        <span className="text-xs text-neutral-500">{proj.stack?.join(" · ")}</span>
      </div>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">{proj.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-400">{proj.summary}</p>
      {links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className={
                i === 0
                  ? "border border-blue-400 bg-blue-400 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-transparent hover:text-blue-400"
                  : "border border-neutral-600 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-blue-400 hover:text-blue-400"
              }
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
      {proj.image && (
        <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-neutral-800">
          <Image src={proj.image.src} alt={proj.image.alt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
        </div>
      )}
      <Prose className="mt-8">
        <MDXRemote source={proj.body.raw} />
      </Prose>
    </article>
  );
}
