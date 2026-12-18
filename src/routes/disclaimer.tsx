import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer — Laxman Kumar" },
      { name: "description", content: "Content disclaimer for laxmankumar.in." },
      { property: "og:title", content: "Disclaimer — Laxman Kumar" },
      { property: "og:description", content: "General informational disclaimer for laxmankumar.in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <PublicLayout>
      <article className="pt-32 pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">Legal</p>
          <h1 className="font-serif text-5xl text-foreground">Disclaimer</h1>
          <div className="space-y-5 text-sm text-muted-foreground leading-7">
            <p>
              All articles, books, speaking topics, and community resources shared on laxmankumar.in
              are intended for educational, motivational, and personal growth purposes only.
            </p>
            <p>
              Content on this website does not constitute professional financial, legal, medical, or
              psychological advice. External links (such as Pothi book store or social media
              platforms) are governed by their respective websites' terms and privacy policies.
            </p>
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}