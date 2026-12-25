import "./globals.css";
import "./editorial.css";
import localFont from "next/font/local";
const body = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--body",
  weight: "100 1000",
});
const heading = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--heading",
  weight: "200 800",
});
const editorial = localFont({
  src: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
  style: "italic",
  weight: "400 900",
  variable: "--editorial",
});
import { profile as p } from "@/data/portfolio";
import Nav from "@/components/Nav";
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: p.seoTitle, template: "%s | " + p.name },
  description: p.description,
  keywords: [
    "Software Engineer",
    "Java Developer",
    "Full Stack Developer",
    "Computer Science Engineering",
    "Spring Boot",
    "React",
    "Software Development",
    "Backend Development",
    "Developer Portfolio",
  ],
  openGraph: { title: p.seoTitle, description: p.description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={[body.variable, heading.variable, editorial.variable].join(
        " ",
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch{}',
          }}
        />
      </head>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
