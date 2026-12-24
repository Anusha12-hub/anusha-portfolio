import { external } from "@/lib/links";
export const profile = {
  name: "Posa Sai Anusha",
  display: "Anusha Posa",
  headline:
    "ServiceNow Certified Application Developer | Java Full Stack Developer",
  status: "Final-year B.Tech Computer Science and Engineering student",
  location: "Andhra Pradesh, India",
  email: "anushaposa125@gmail.com",
  phone: process.env.NEXT_PUBLIC_PHONE || null,
  github: external("https://github.com/Anusha12-hub"),
  linkedin: external("https://www.linkedin.com/in/posa-sai-anusha-2aaa73300/"),
  photo: null as string | null,
  resume: "/resume.pdf",
  summary:
    "Final-year Computer Science and Engineering student with three ServiceNow certifications and hands-on experience developing enterprise applications using custom tables, automated workflows and role-based access controls. Strong foundation in Java, Object-Oriented Programming, Data Structures and Algorithms, and Database Management Systems, complemented by full-stack development internship experience. Passionate about building secure, scalable and efficient digital solutions.",
  about: [
    "I'm a Computer Science and Engineering student at Mohan Babu University with a strong interest in enterprise application development, workflow automation and full-stack software engineering. My experience with ServiceNow has helped me understand how structured data, secure access controls and automated workflows can solve real-world business challenges.",
    "Alongside ServiceNow, I enjoy working with Java and modern web technologies to build practical software solutions. Through academic projects, internship experience and leadership responsibilities, I have developed a collaborative, analytical and problem-solving approach to technology.",
  ],
  roles: [
    "ServiceNow Certified Application Developer",
    "Java Developer",
    "Full Stack Developer",
    "Enterprise Application Developer",
    "Workflow Automation Enthusiast",
  ],
  targets:
    "ServiceNow Developer, Java Developer, Associate Software Engineer and Full Stack Developer",
  interests:
    "ServiceNow, Java, full-stack and enterprise application development, workflow automation and software engineering",
  tag: "Building Intelligent Workflows. Engineering Impactful Solutions.",
  sub: "From enterprise automation to full-stack innovation.",
};
export const education = [
  [
    "B.Tech · Computer Science and Engineering (ongoing)",
    "Mohan Babu University, Tirupati, Andhra Pradesh",
    "August 2023 – May 2027",
    "8.83 CGPA",
  ],
  [
    "Intermediate · Class XII",
    "Narayana Junior College, Hindupur, Andhra Pradesh",
    "March 2023",
    "97.4%",
  ],
  [
    "SSC · Class X",
    "Panchajanya Brilliants’ High School, Hindupur, Andhra Pradesh",
    "March 2021",
    "99.6%",
  ],
];
export const experience = [
  [
    "ServiceNow Application Development",
    "Hands-on project experience",
    "Built applications with custom tables, forms and workflows. Worked with ITSM processes, Flow Designer and UI Policies. Configured role-based ACLs and applied data modeling concepts.",
  ],
  [
    "Full Stack Development Intern",
    "InternPe",
    "Developed responsive web components with HTML, CSS and JavaScript from application requirements. Debugged and tested functionality using version control and structured development practices.",
  ],
];
export const leadership = [
  [
    "ACM Student Chapter",
    "Official Member and Treasurer",
    "Contributed to chapter activities and student leadership in the Association for Computing Machinery.",
  ],
  [
    "National Techno-Cultural Fest",
    "Marketing Core Committee Member",
    "Worked with teammates on event marketing and communication.",
  ],
  [
    "National Service Scheme",
    "Former NSS Coordinator",
    "Coordinated community activities and supported student involvement.",
  ],
];

export const certificationLinks = {
  CSA: { verify: "", file: "/certificates/csa.png", issued: "April 9, 2026" },
  CAD: { verify: "", file: "/certificates/cad.png", issued: "June 24, 2026" },
  "CIS-DF": {
    verify: "",
    file: "/certificates/cis-df.png",
    issued: "June 10, 2026",
  },
};
export const projectLinks = {
  queueless: {
    slug: "queueless",
    liveDemo: "https://queue-less-pi-teal.vercel.app/",
    github: "https://github.com/Anusha12-hub/QueueLess",
    documentation: "",
    demoVideo: "",
    externalPage: "",
  },
  campusLostAndFound: {
    slug: "lost-and-found",
    liveDemo: "",
    github: "",
    documentation: "",
    demoVideo: "",
    externalPage: "",
  },
};
export const certs = (
  [
    [
      "CSA",
      "Certified System Administrator",
      "Demonstrates foundational knowledge of the ServiceNow platform, system administration, application configuration and platform capabilities.",
    ],
    [
      "CAD",
      "Certified Application Developer",
      "Demonstrates knowledge of developing applications on the ServiceNow platform, including application logic, data models, workflows and security.",
    ],
    [
      "CIS-DF",
      "Certified Implementation Specialist - Data Foundations (CMDB and CSDM)",
      "Covers configuration items and their relationships in the Configuration Management Database (CMDB), and how the Common Service Data Model (CSDM) connects business and technical services.",
    ],
  ] as const
).map(([code, title, description]) => ({
  code,
  title,
  description,
  category: "Certification",
  issuer: "ServiceNow",
  ...certificationLinks[code],
}));
export const skills = [
  [
    "ServiceNow",
    "Certified knowledge & application experience",
    "Application Development, Custom Tables, Flow Designer, UI Policies, Access Control Lists, ITSM, CMDB, CSDM",
  ],
  ["Languages", "Academic foundation", "Java, SQL, JavaScript"],
  [
    "Java concepts",
    "Academic foundation",
    "Object-Oriented Programming, Collections Framework, Exception Handling",
  ],
  [
    "Core computer science",
    "Academic foundation",
    "Data Structures and Algorithms, Database Management Systems",
  ],
  [
    "Web development",
    "Hands-on experience",
    "HTML5, CSS3, Bootstrap, React.js",
  ],
  [
    "Backend & full stack",
    "QueueLess project",
    "Spring Boot, REST APIs, WebSockets, JWT, PostgreSQL",
  ],
  [
    "Tools & deployment",
    "Development tools and project experience",
    "Git, GitHub, VS Code, Docker, Vercel, Render, Neon PostgreSQL",
  ],
];
export const projects = [
  {
    kind: "queue",
    slug: projectLinks.queueless.slug,
    links: projectLinks.queueless,
    name: "QueueLess",
    title: "Intelligent Virtual Queue Management System",
    category: "Java Full Stack Development",
    image: "/projects/queueless/landing.webp",
    problem:
      "Citizens can travel to a service counter only to find a long line. A printed ticket gives little guidance on when to return.",
    solution:
      "A full-stack virtual queue management platform designed to reduce physical waiting times and streamline citizen services through digital queue booking, real-time tracking and intelligent scheduling.",
    tech: "Java, Spring Boot, React.js, PostgreSQL, REST APIs, WebSockets, JWT, Docker, Vercel, Render, Neon PostgreSQL",
    features:
      "Digital queue booking · QR-based tickets · Real-time tracking · Intelligent scheduling · Secure authentication · Cloud-hosted deployment",
    implementation:
      "React loads ticket details through REST. A WebSocket message signals a change, then the browser fetches fresh authorized data. Polling provides a fallback when the connection drops.",
    security:
      "Spring Security checks signed tokens and session state. Ownership and facility membership restrict record access. Refresh tokens rotate through an HttpOnly cookie.",
    lesson:
      "Separating a change notification from the record itself keeps access decisions in the API and lets the same fetch logic handle reconnects.",
    nodes: [
      ["React", "Visitors choose a service and track their ticket."],
      ["REST API", "Axios requests authorized ticket data."],
      ["Spring Boot", "Java services coordinate bookings and scheduling."],
      ["JWT", "Spring Security validates the access token."],
      ["PostgreSQL", "Stores persistent service and ticket records."],
      ["WebSockets", "STOMP signals trigger a fresh request."],
      [
        "Cloud",
        "Deployment design pairs Vercel with Render and Neon PostgreSQL.",
      ],
    ],
  },
  {
    kind: "campus",
    slug: projectLinks.campusLostAndFound.slug,
    links: projectLinks.campusLostAndFound,
    name: "Campus Lost and Found",
    title: "Management System",
    category: "ServiceNow Enterprise Application Development",
    image: null as string | null,
    problem:
      "Reports scattered across messages and paper logs are hard to match, assign and follow up.",
    solution:
      "A ServiceNow application designed to organize campus lost and found requests through structured data, automated workflows, role-based access controls and efficient request status management.",
    tech: "ServiceNow, Flow Designer, Custom Tables, Forms, UI Policies, ACLs, CMDB, CSDM",
    features:
      "Custom tables and forms · Workflow-driven request handling · Automated task routing · Request status management · Role-based access controls · Structured service and configuration data",
    implementation:
      "Consistent form fields make reports easier to compare. Flow Designer routes work so a request has a next step. CMDB concepts describe configuration items and their relationships. CSDM connects those relationships to the services they support.",
    security:
      "Role-based ACLs restrict who can read or update records. UI Policies guide form entry, while access checks protect the underlying data.",
    lesson:
      "Modeling request states separately from permissions helps clarify both what happens next and who can act.",
    nodes: [
      ["Submission", "A reporter submits item details through a form."],
      [
        "Record creation",
        "A custom table stores the request in a consistent format.",
      ],
      ["Workflow", "Flow Designer evaluates the request."],
      ["Task routing", "Assign work for review."],
      ["Status", "Track the request while the item is being located."],
      ["Resolution", "Record the outcome and close the request."],
    ],
  },
];
export type Project = (typeof projects)[number];
