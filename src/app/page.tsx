import Home from "@/components/Home";
import { profile as p } from "@/data/portfolio";
export const metadata = {
  alternates: process.env.SITE_URL ? { canonical: "/" } : undefined,
};
export default function Page() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: p.name,
          alternateName: p.display,
          description: p.summary,
          jobTitle: p.headline,
          sameAs: [p.github, p.linkedin].filter(Boolean),
          email: p.email,
          knowsAbout: p.interests.split(", "),
        })}
      </script>
      <Home />
    </>
  );
}
