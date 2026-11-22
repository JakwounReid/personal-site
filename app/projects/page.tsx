import { ProjectCard } from "@/components/project-card";
import { groupLabels, projectsIn, type ProjectGroup } from "@/lib/projects";

export const metadata = {
  title: "Projects",
  description: "Planners, apps, tools and curriculum built by Jakwoun Reid.",
};

const sections: ProjectGroup[] = ["product", "tool", "teaching"];

export default function Projects() {
  const earlier = projectsIn("earlier");
  return (
    <div className="space-y-16">
      <header>
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Projects</p>
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">What I&apos;m building</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
          Products people can use, the tools I run my own work on, and the curriculum I teach.
        </p>
      </header>

      {sections.map((g) => {
        const list = projectsIn(g);
        if (!list.length) return null;
        const { eyebrow, title, intro } = groupLabels[g];
        return (
          <section key={g}>
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">{eyebrow}</p>
            <h2 className="text-2xl font-black tracking-tight text-white">{title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-400">{intro}</p>
            <div className={`mt-6 grid gap-6 ${g === "product" ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {list.map((p) => (
                <ProjectCard key={p.slug} project={p} size={g === "product" ? "lg" : "md"} />
              ))}
            </div>
          </section>
        );
      })}

      {earlier.length > 0 && (
        <details className="group border-t border-neutral-800 pt-6">
          <summary className="cursor-pointer list-none text-sm font-semibold text-neutral-300 hover:text-white">
            <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
            {groupLabels.earlier.title} ({earlier.length})
          </summary>
          <p className="mt-3 text-sm text-neutral-500">{groupLabels.earlier.intro}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {earlier.map((p) => (
              <ProjectCard key={p.slug} project={p} size="sm" />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
