import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Enquiry } from "@/components/enquiry";
export const metadata = {
  title: "Contact",
  description: "Send Verveschool your profile, a hiring brief or a question.",
  alternates: { canonical: "/contact" },
};
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { type, role } = await searchParams;
  const kind = ["candidate", "hiring", "terms"].includes(type || "")
    ? type!
    : "contact";
  const subject = typeof role === "string" ? role.slice(0, 200) : "";
  return (
    <>
      <SiteHeader />
      <main className="editorial-wrap contact" id="main-content" tabIndex={-1}>
        <Enquiry key={kind + subject} initial={kind} subject={subject} />
      </main>
      <SiteFooter />
    </>
  );
}
