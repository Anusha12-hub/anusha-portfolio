import { projects } from "@/data/portfolio";
export default function sitemap() {
  return [
    "",
    "/resume",
    "/recruiter",
    ...projects.map((x) => "/projects/" + x.slug),
  ].map((path) => ({
    url: (process.env.SITE_URL || "http://localhost:3000") + path,
  }));
}
