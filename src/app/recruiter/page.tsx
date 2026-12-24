import Resume from "@/components/Resume";
export const metadata = {
  title: "Recruiter quick view",
  alternates: process.env.SITE_URL ? { canonical: "/recruiter" } : undefined,
};
export default function Page() {
  return <Resume quick />;
}
