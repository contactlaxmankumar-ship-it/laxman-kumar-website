import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { VERIFIED_LINKS } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Laxman Kumar" },
      { name: "description", content: "Terms and Conditions for using laxmankumar.in." },
      { property: "og:title", content: "Terms & Conditions — Laxman Kumar" },
      { property: "og:description", content: "Website usage terms for laxmankumar.in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PublicLayout>
      <article className="pt-32 pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">Legal</p>
          <h1 className="font-serif text-5xl text-foreground">Terms &amp; Conditions</h1>
          <div className="space-y-5 text-sm text-muted-foreground leading-7">
            <p>
              By accessing laxmankumar.in or registering for The Insight Room Youth Community, you
              agree to these Terms &amp; Conditions.
            </p>
            <h2 className="font-serif text-2xl text-foreground pt-2">1. Intellectual Property</h2>
            <p>
              All original essays, articles, branding, and free community resources published on
              this website belong to Laxman Kumar and The Insight Room Writes unless stated
              otherwise. You may read and download free resources for personal, non-commercial use.
            </p>
            <h2 className="font-serif text-2xl text-foreground pt-2">2. Community &amp; Comments</h2>
            <p>
              Users agree to submit accurate information and respectful comments. We reserve the
              right to moderate or remove spam, abusive content, or duplicate registrations.
            </p>
            <h2 className="font-serif text-2xl text-foreground pt-2">3. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a href={`mailto:${VERIFIED_LINKS.email}`} className="text-primary underline">
                {VERIFIED_LINKS.email}
              </a>
              .
            </p>
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}