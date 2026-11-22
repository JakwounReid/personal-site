import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { projectHref } from "@/lib/projects";

const stateStyle: Record<Project["state"], string> = {
  Live: "border-blue-400/40 bg-blue-400/10 text-blue-400",
  Beta: "border-blue-300/30 bg-transparent text-blue-200",
  Building: "border-neutral-500/50 bg-neutral-500/10 text-neutral-300",
  Archived: "border-neutral-700 bg-transparent text-neutral-500",
};

export function StateBadge({ state }: { state: Project["state"] }) {
  return (
    <span className={`rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${stateStyle[state]}`}>
      {state}
    </span>
  );
}

/** Card used on /projects and the homepage. `size="lg"` shows the image and highlights. */
export function ProjectCard({ project: p, size = "md" }: { project: Project; size?: "md" | "lg" | "sm" }) {
  const href = projectHref(p);
  const external = href.startsWith("http");
  const inner = (
    <>
      {size === "lg" && p.image && (
        <div className="relative -mx-6 -mt-6 mb-5 aspect-[4/3] overflow-hidden border-b border-neutral-800 bg-neutral-900">
          <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
        </div>
      )}
      <div className="flex items-center gap-2">
        <StateBadge state={p.state} />
        {p.stack && size !== "sm" && <span className="truncate text-xs text-neutral-500">{p.stack.slice(0, 4).join(" · ")}</span>}
      </div>
      <p className={`mt-3 font-bold text-white ${size === "lg" ? "text-xl" : ""}`}>{p.title}</p>
      <p className="mt-2 text-sm text-neutral-400">{p.summary}</p>
      {size === "lg" && p.highlights && (
        <ul className="mt-4 space-y-1.5 text-sm text-neutral-300">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="text-blue-400">–</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex-1" />
      <span className="mt-4 text-sm font-semibold text-blue-400 group-hover:text-blue-300">
        {external ? "Open ↗" : "Read more →"}
      </span>
    </>
  );
  const cls = "group flex flex-col border border-neutral-800 bg-neutral-900/50 p-6 transition-colors hover:border-blue-500/40 hover:bg-blue-950/10";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
