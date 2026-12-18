import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Printer, Mail, MessageCircle, ArrowRight } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { VERIFIED_LINKS, useSiteSettings, useSpeakingTopics } from "@/lib/site-data";

export const Route = createFileRoute("/media-kit")({
  head: () => ({
    meta: [
      { title: "Media Kit — Laxman Kumar" },
      {
        name: "description",
        content:
          "Official Media Kit for Laxman Kumar — professional bio, education, book details, speaking topics, social profiles, and press contact.",
      },
      { property: "og:title", content: "Media Kit — Laxman Kumar" },
      {
        property: "og:description",
        content: "Download the official Media Kit for Laxman Kumar and The Insight Room Writes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MediaKitPage,
});

function MediaKitPage() {
  const { data: settings } = useSiteSettings();
  const { data: topics } = useSpeakingTopics();
  const general = settings?.general;
  const pdfUrl = settings?.assets?.media_kit_pdf_url;

  return (
    <PublicLayout>
      <section className="pt-32 pb-14 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Press &amp; Organisers</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-medium text-foreground">
              Official Media Kit
            </h1>
            <p className="text-base text-muted-foreground max-w-2xl">
              Verified biography, book overview, speaking topics, and direct contact details for
              colleges, event organisers, podcasts, and collaborators.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {pdfUrl ? (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-light transition-colors"
              >
                <Download className="w-4 h-4" /> Download Media Kit PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-light transition-colors"
              >
                <Printer className="w-4 h-4" /> Save / Print Media Kit PDF
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      <section className="py-16 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-sm border border-border bg-card p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Professional Introduction</p>
            <h2 className="font-serif text-2xl text-foreground">Laxman Kumar</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Author of <em className="text-foreground">21 Ke Baad Kya?</em>, youth-focused creator,
              and founder of The Insight Room Writes. Tagline: "One Thought Can Change a Thousand
              Lives."
            </p>
          </div>

          <div className="rounded-sm border border-border bg-card p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Education &amp; Roots</p>
            <h2 className="font-serif text-2xl text-foreground">Background</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Originally from Velangari, Sirohi, Rajasthan. Completed Integrated MBA in Finance from
              Indus University, Ahmedabad (June 2026).
            </p>
          </div>

          <div className="rounded-sm border border-border bg-card p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Published Book</p>
            <h2 className="font-serif text-2xl text-foreground">21 Ke Baad Kya?</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A book addressing the career questions, rejections, and self-doubt young people face
              after turning 21. Available in Paperback and Ebook via Pothi.
            </p>
          </div>

          <div className="rounded-sm border border-border bg-card p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Initiative</p>
            <h2 className="font-serif text-2xl text-foreground">The Insight Room Writes</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A personal initiative, independent publishing brand, and youth-focused content
              platform home to The Insight Room Youth Community.
            </p>
          </div>

          <div className="md:col-span-2 rounded-sm border border-border bg-card p-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Speaking Topics</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(topics ?? []).map((t) => (
                <div key={t.id} className="rounded-sm border border-border bg-background p-4 text-sm text-foreground">
                  {t.title}
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 rounded-sm border border-primary/25 bg-card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-primary">Press &amp; Booking Contact</p>
              <div className="flex flex-wrap gap-5 text-sm text-foreground">
                <a
                  href={`mailto:${general?.contact_email || VERIFIED_LINKS.email}`}
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  {general?.contact_email || VERIFIED_LINKS.email}
                </a>
                <a
                  href={general?.whatsapp_url || VERIFIED_LINKS.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  <MessageCircle className="w-4 h-4 text-primary" />
                  {general?.whatsapp_display || VERIFIED_LINKS.whatsappDisplay}
                </a>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-light"
            >
              Send Enquiry <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}