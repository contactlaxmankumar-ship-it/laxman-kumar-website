import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicLayout";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Laxman Kumar" },
      { name: "description", content: "Cookie Policy for laxmankumar.in." },
      { property: "og:title", content: "Cookie Policy — Laxman Kumar" },
      { property: "og:description", content: "How cookies and analytics are used on laxmankumar.in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CookiePolicyPage,
});

function CookiePolicyPage() {
  return (
    <PublicLayout>
      <article className="pt-32 pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">Legal</p>
          <h1 className="font-serif text-5xl text-foreground">Cookie Policy</h1>
          <div className="space-y-5 text-sm text-muted-foreground leading-7">
            <p>
              laxmankumar.in uses essential cookies and browser storage strictly necessary for
              secure authentication (for administrators) and smooth site navigation.
            </p>
            <p>
              When optional analytics are enabled by the site administrator, analytics scripts
              respect user preferences and browser cookie controls. You can clear or disable cookies
              at any time through your browser settings.
            </p>
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}