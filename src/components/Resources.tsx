import { ExternalLink } from "lucide-react";
import { type Project, type certs, profile } from "@/data/portfolio";
import { certificate, external } from "@/lib/links";
function Resource({ url, label }: { url?: string; label: string }) {
  return url ? (
    <a
      className="btn resource"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <ExternalLink aria-hidden size={16} />
      <span className="sr-only">opens in a new tab</span>
    </a>
  ) : null;
}
export function Credentials({ item }: { item: (typeof certs)[number] }) {
  return (
    <div className="row resources">
      <Resource label="View Certification" url={certificate(item.file)} />
      <Resource label="Verify Credential" url={external(item.verify)} />
    </div>
  );
}
const titles = {
  liveDemo: "Live Demo",
  github: "View Source Code",
  documentation: "Project Documentation",
  demoVideo: "Demo Video",
  externalPage: "View Project",
};
export function Resources({ project }: { project: Project }) {
  return (
    <>
      {(Object.keys(titles) as (keyof typeof titles)[]).map((k) => (
        <Resource key={k} label={titles[k]} url={external(project.links[k])} />
      ))}
    </>
  );
}

export function Profiles() {
  return (
    <div className="row profiles">
      <Resource label="LinkedIn" url={profile.linkedin} />
      <Resource label="GitHub" url={profile.github} />
    </div>
  );
}
