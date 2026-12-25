import { external } from "./links";
import {
  profile as p,
  projects,
  skills,
  certs,
  education,
  experience,
  leadership,
} from "@/data/portfolio";
type Answer = [string, string?];
const project = (i: number): Answer => [
  projects[i].solution + " " + projects[i].tech,
  "/projects/" + projects[i].slug,
];
export const answers: Record<string, Answer> = {
  whoami: [p.name + " · " + p.headline + " · " + p.sub, "/#home"],
  about: [p.summary, "/#about"],
  skills: [
    skills
      .map(([title, level, items]) => title + " (" + level + ") — " + items)
      .join(" · "),
    "/#skills",
  ],
  certifications: [
    certs
      .map(
        (c) =>
          c.issuer + " " + c.code + " — " + c.title + " (" + c.category + ")",
      )
      .join(" · "),
    "/#certifications",
  ],
  languages: [skills[0][2], "/#skills"],
  servicenow: [experience[1].join(" · "), "/#experience"],
  java: [
    skills[1][2] +
      ". In QueueLess, Anusha uses Java and Spring Boot for queue management.",
    "/projects/" + projects[0].slug,
  ],
  projects: [
    projects.map((x) => x.name + " — " + x.title).join(" · "),
    "/#projects",
  ],
  queueless: project(0),
  lostfound: project(1),
  education: [education[0].join(" · "), "/#education"],
  experience: [experience[0].join(" · "), "/#experience"],
  leadership: [
    leadership.map((x) => x.slice(0, 2).join(" — ")).join(" · "),
    "/#leadership",
  ],
  contact: [p.email + (p.phone ? " · " + p.phone : ""), "/#contact"],
  resume: ["View and print " + p.display + "’s resume.", "/resume"],
  github: ["Anusha's GitHub profile", p.github],
  linkedin: ["Anusha's LinkedIn profile", p.linkedin],
  source: [
    "QueueLess source code on GitHub",
    external(projects[0].links.github),
  ],
  demo: [
    "Open the live QueueLess application",
    external(projects[0].links.liveDemo),
  ],
  ...Object.fromEntries(
    certs.map((c) => [
      c.code.toLowerCase(),
      [c.title + " - Issued " + c.issued, c.file],
    ]),
  ),
  career: [
    p.targets + ". Interests include " + p.interests + ".",
    "/recruiter",
  ],
};
const intents: [RegExp, string][] = [
  [/resume|\bcv\b/, "resume"],
  [/linkedin|linked in/, "linkedin"],
  [/campus|lost|\bfound\b|servicenow project/, "lostfound"],
  [/\brepo\b|repository|source code|queue.*github|github.*queue/, "source"],
  [
    /live demo|deployment|deployed|queue.*(live|website|demo)|demo.*queue/,
    "demo",
  ],
  [/github/, "github"],
  [/\bcsa\b|system administrator/, "csa"],
  [/\bcad\b|certified application developer/, "cad"],
  [/cis.df|cmdb|csdm|data foundations/, "cis-df"],
  [/certif|\bcsa\b|\bcad\b|cmdb|csdm/, "certifications"],
  [/queue|ticket/, "queueless"],

  [/intern|internpe/, "experience"],
  [/cgpa|university|education|study|college|academic/, "education"],
  [/leader|acm|nss|fest/, "leadership"],
  [/role|target|interest|career/, "career"],
  [/contact|email|reach/, "contact"],
  [/\bjava\b|spring/, "java"],
  [/servicenow|service now/, "servicenow"],
  [/project/, "projects"],
  [/language/, "languages"],
  [/skills|technolog/, "skills"],
  [/about|problem.solving|background|who is|profile|^hi$|^hello$/, "about"],
  [/experience/, "experience"],
];
export function ask(q: string, last?: string): Answer {
  if (
    last === "/projects/" + projects[0].slug &&
    !/profile|campus|lost|linkedin/.test(q) &&
    /github|source|demo|live/.test(q)
  )
    return /github|source/.test(q) ? answers.source : answers.demo;
  const key = intents.find(([re]) => re.test(q))?.[1];
  if (
    /salary|birthday|\bage\b|address|married|hobb|password|duration|phone/.test(
      q,
    )
  )
    return ["That information isn’t available in this profile."];
  if (
    last?.startsWith("/projects/") &&
    /its|stack|security|features|how does it/.test(q) &&
    !["queueless", "lostfound"].includes(key || "")
  ) {
    const x = projects.find((x) => last.endsWith(x.slug))!;
    return [
      /security/.test(q) ? x.security : /stack/.test(q) ? x.tech : x.features,
      last,
    ];
  }
  return key
    ? answers[key]
    : [
        "That information isn’t available. Try asking about projects, education or certifications.",
      ];
}
