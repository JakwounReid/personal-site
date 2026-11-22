import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Post {
  slug: string;
  title: string;
  summary: string;
  tags?: string[];
  publishDate: string;
  status: "draft" | "published";
  thumbnail?: string;
  series?: string;
  seriesOrder?: number;
  body: {
    raw: string;
  };
}

export type { Project } from "./projects";


const BLOG_DIR = path.join(process.cwd(), "content/blog");

function loadPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .reduce<Post[]>((acc, filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf-8");
      const { data, content } = matter(raw);
      if ((data.status ?? "draft") !== "published") return acc;
      acc.push({
        slug,
        title: data.title ?? slug,
        summary: data.summary ?? "",
        tags: data.tags ?? [],
        publishDate: data.publishDate ?? "",
        status: "published",
        thumbnail: data.thumbnail ?? "",
        series: data.series,
        seriesOrder: data.seriesOrder,
        body: { raw: content },
      });
      return acc;
    }, []);
}

export const allPosts: Post[] = loadPosts();

export { allProjects } from "./projects";

export const allLogs: Post[] = [];
