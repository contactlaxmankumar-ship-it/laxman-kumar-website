import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Award, Instagram, Linkedin, Mic, Youtube } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { Book3DShowcase } from "@/components/Book3DShowcase";
import {
  DEFAULT_COVER_URL,
  VERIFIED_LINKS,
  useAchievements,
  useBooks,
  useProjects,
  useSiteSettings,
  useSpeakingTopics,
} from "@/lib/site-data";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "My Work — Laxman Kumar" },
      {
        name: "description",
        content:
          "Explore Laxman Kumar's published book 21 Ke Baad Kya?, The Insight Room Writes, content creation, speaking topics, projects, and milestones.",
      },
      { property: "og:title", content: "My Work — Laxman Kumar" },
      {
        property: "og:description",
        content:
          "Books, The Insight Room Writes, content creation, speaking topics, and youth-focused projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { data: settings } = useSiteSettings();
  const { data: books } = useBooks();
  const { data: topics } = useSpeakingTopics();
  const { data: projects } = useProjects();
  const { data: achievements } = useAchievements();

  const featuredBook = books?.find((b) => b.is_featured) ?? books?.[0];
  const general = settings?.general;
  const assets = settings?.assets;

  return (
    <PublicLayout>
      <section className="pt-32 pb-16 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto space-y-5">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">Portfolio &amp; Initiatives</p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-foreground">
            My Work
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Books, independent publishing, digital storytelling, and youth-focused initiatives built
            to spark clarity and action.
          </p>
        </div>
      </section>

      <div className="gold-divider" />

      {/* A. Books & Publications */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Book3DShowcase
              title={featuredBook?.title ?? "21 Ke Baad Kya?"}
              author={featuredBook?.author ?? "Laxman Kumar"}
              coverUrl={featuredBook?.cover_url || DEFAULT_COVER_URL}
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Books &amp; Publications</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
              {featuredBook?.title ?? "21 Ke Baad Kya?"}
            </h2>
            <p className="text-base text-foreground/90 leading-relaxed">
              {featuredBook?.short_intro}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {featuredBook?.description}
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <a
                href={featuredBook?.paperback_url || VERIFIED_LINKS.bookPaperback}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-light transition-colors"
              >
                Order Paperback <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={featuredBook?.ebook_url || VERIFIED_LINKS.bookEbook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border border-primary/50 text-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-primary/10 transition-colors"
              >
                Buy Ebook <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* B. The Insight Room Writes */}
      <section className="py-24 px-5 sm:px-8 bg-surface/50 border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="aspect-square max-w-xs mx-auto rounded-sm border border-primary/30 bg-card flex items-center justify-center p-8 text-center">
              {assets?.insight_room_logo_url ? (
                <img
                  src={assets.insight_room_logo_url}
                  alt="The Insight Room Writes logo"
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Brand Mark</p>
                  <p className="font-serif text-3xl gold-text-gradient leading-tight">
                    The Insight Room Writes
                  </p>
                  <p className="text-[11px] text-muted-foreground">Upload logo via Admin → Settings</p>
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Founded Initiative</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
              The Insight Room Writes
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              The Insight Room Writes is a personal initiative, an independent publishing brand, and
              a youth-focused content platform dedicated to thoughtful writing, practical guidance,
              and honest conversations for young adults.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                "Personal Initiative",
                "Independent Publishing Brand",
                "Youth-Focused Content Platform",
              ].map((pill) => (
                <div
                  key={pill}
                  className="rounded-sm border border-border bg-card px-4 py-3 text-xs uppercase tracking-[0.14em] text-foreground"
                >
                  {pill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Content Creation */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Digital Presence</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">Content Creation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Instagram",
                handle: "@laxmankumar.in",
                desc: "Short-form reflections, reels on mindset, and everyday lessons for young adults.",
                url: general?.instagram_url || VERIFIED_LINKS.instagram,
                icon: Instagram,
              },
              {
                title: "YouTube",
                handle: "@TheInsightRoomwrites",
                desc: "Longer conversations on career clarity, books, and navigating life after 21.",
                url: general?.youtube_url || VERIFIED_LINKS.youtube,
                icon: Youtube,
              },
              {
                title: "LinkedIn",
                handle: "Laxman Kumar",
                desc: "Professional reflections, writing updates, and youth career perspectives.",
                url: general?.linkedin_url || VERIFIED_LINKS.linkedin,
                icon: Linkedin,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-card rounded-sm p-7 space-y-4 group"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-6 h-6 text-primary" />
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground">{item.title}</h3>
                  <p className="text-xs uppercase tracking-[0.16em] text-primary">{item.handle}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Speaking & Public Engagements */}
      <section className="py-24 px-5 sm:px-8 bg-surface/50 border-y border-border">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">
              Speaking &amp; Public Engagements
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
              Open for Formal Speaking Invitations
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              I am open to invitations from colleges, universities, student clubs, and youth
              organisations to speak on career clarity, mindset, and life after 21.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(topics ?? []).map((t) => (
              <div key={t.id} className="rounded-sm border border-border bg-card p-6 space-y-2">
                <Mic className="w-4 h-4 text-primary" />
                <h3 className="font-serif text-2xl text-foreground">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.description}</p>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors"
          >
            Invite Me to Speak <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* E. Upcoming Projects & Ventures */}
      {projects && projects.length > 0 && (
        <section className="py-24 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.26em] text-primary">Ventures</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
                Projects &amp; Initiatives
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((p) => (
                <div key={p.id} className="editorial-card rounded-sm p-7 space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-primary">
                    {p.category} · {p.status}
                  </span>
                  <h3 className="font-serif text-2xl text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                  {p.external_url && (
                    <a
                      href={p.external_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-primary pt-2"
                    >
                      Learn More <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* F. Achievements & Milestones */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Verified Milestones</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
              Achievements &amp; Milestones
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {(achievements ?? []).map((a) => (
              <div
                key={a.id}
                className="rounded-sm border border-border bg-card p-7 flex items-start gap-4"
              >
                <Award className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.2em] text-primary">{a.year_label}</p>
                  <h3 className="font-serif text-2xl text-foreground">{a.title}</h3>
                  {a.subtitle && <p className="text-sm text-muted-foreground">{a.subtitle}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}