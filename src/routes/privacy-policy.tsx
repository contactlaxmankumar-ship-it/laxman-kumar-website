import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";
import { VERIFIED_LINKS } from "@/lib/site-data";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Laxman Kumar" },
      { name: "description", content: "Privacy Policy for laxmankumar.in and The Insight Room Youth Community." },
      { property: "og:title", content: "Privacy Policy — Laxman Kumar" },
      { property: "og:description", content: "How laxmankumar.in collects, stores, and protects visitor data." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <article className="pt-32 pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">Legal</p>
          <h1 className="font-serif text-5xl text-foreground">Privacy Policy</h1>
          <p className="text-xs text-muted-foreground">Effective Date: 2026 · laxmankumar.in</p>
          <div className="space-y-5 text-sm text-muted-foreground leading-7">
            <p>
              This Privacy Policy explains how Laxman Kumar ("we", "our") collects, uses, and
              safeguards information submitted through laxmankumar.in.
            </p>
            <h2 className="font-serif text-2xl text-foreground pt-2">1. Information We Collect</h2>
            <p>
              We collect only the information you voluntarily provide: contact form enquiries (name,
              email, organization, purpose, message), newsletter subscriptions (email and optional
              marketing consent), blog comments (name, email, comment text), and registrations for
              The Insight Room Youth Community (full name, email, age group, city, area of interest,
              and optional WhatsApp number).
            </p>
            <h2 className="font-serif text-2xl text-foreground pt-2">2. How We Use Your Data</h2>
            <p>
              We use your information to respond to enquiries, deliver weekly newsletter letters
              when you opt in, manage your community membership, and moderate blog comments. Member
              records are kept strictly private and are never displayed publicly or sold to third
              parties.
            </p>
            <h2 className="font-serif text-2xl text-foreground pt-2">3. Data Retention &amp; Deletion</h2>
            <p>
              You may request access, correction, or deletion of your personal data at any time by
              writing to{" "}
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