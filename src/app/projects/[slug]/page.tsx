import { Resources } from "@/components/Resources";
import { projects } from "@/data/portfolio";
import { notFound } from "next/navigation";
import Link from "next/link";
import Demos from "@/components/Demos";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((x) => x.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const x = await project(props);
  return {
    title: x.name + " | " + x.category,
    description: x.solution,
    openGraph: { title: x.name + " | " + x.category, description: x.solution },
    alternates: process.env.SITE_URL
      ? { canonical: "/projects/" + x.slug }
      : undefined,
  };
}
export default async function Page(props: Props) {
  const x = await project(props);
  return (
    <main className={"paper study " + x.kind}>
      <Link href="/#projects">← All projects</Link>
      <h1>{x.name}</h1>
      <h3>{x.title}</h3>
      <small>{x.category}</small>
      <p>{x.solution}</p>
      <div className="row">
        <Resources project={x} />
      </div>
      <Demos project={x} />
      {Object.entries({
        Problem: x.problem,
        Solution: x.solution,
        Technology: x.tech,
        Features: x.features,
        Implementation: x.implementation,
        Security: x.security,
        Takeaway: x.lesson,
      }).map(([k, v]) => (
        <div key={k}>
          <h3>{k}</h3>
          <p>{v}</p>
        </div>
      ))}
    </main>
  );
}
