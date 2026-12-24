import Resume from "@/components/Resume";
export const metadata = {
  title: "Resume",
  alternates: process.env.SITE_URL ? { canonical: "/resume" } : undefined,
};
export default function Page() {
  return <Resume />;
}
