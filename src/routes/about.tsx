import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, BookOpen, Compass } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { useSiteSettings } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Me — Laxman Kumar" },
      {
        name: "description",
        content:
          "The personal journey of Laxman Kumar — from Velangari in Sirohi, Rajasthan to Ahmedabad, Indus University, and writing 21 Ke Baad Kya?.",
      },
      { property: "og:title", content: "About Me — Laxman Kumar" },
      {
        property: "og:description",
        content:
          "From Velangari, Rajasthan to Ahmedabad — the story behind 21 Ke Baad Kya? and The Insight Room Writes.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const JOURNEY_TIMELINE = [
  {
    phase: "Roots · Velangari, Sirohi, Rajasthan",
    title: "Growing Up With Quiet Dreams",
    body: "I come from Velangari, a small village in Sirohi, Rajasthan, and a middle-class family. My parents did not have extensive formal education, yet they carried big dreams for me. My father works as a service worker and has been the primary pillar of our family.",
  },
  {
    phase: "Early Foundation · Sirohi",
    title: "Building Discipline & Direction",
    body: "I studied in a government school in my village until Class 10 and later moved to Sirohi for higher education, completing Class 12 in Commerce with high marks.",
  },
  {
    phase: "2022 · Ahmedabad",
    title: "Stepping Into a New City Alone",
    body: "In 2022, I moved to Ahmedabad to pursue an Integrated MBA in Finance at Indus University. Living in a new city alone, meeting new people, and adapting to an unfamiliar environment shaped how I see the world.",
  },
  {
    phase: "June 2026 · Turning Point",
    title: "From Career Uncertainty to 21 Ke Baad Kya?",
    body: "After completing my four-year Integrated MBA journey in June 2026, I faced job interviews, rejections, and real uncertainty. Even when I found employment, I felt the conventional path did not match my ambitions. A candid conversation with my father about what I planned to do next became the turning point — leading me to write 21 Ke Baad Kya? for every young person facing the same questions.",
  },
];

function AboutPage() {
  const { data: settings } = useSiteSettings();
  const assets = settings?.assets;

  return (
    <PublicLayout>
      <section className="pt-32 pb-16 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">My Story</p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-foreground leading-[1.02]">
              From a Small Village in Rajasthan to a Purpose Beyond Myself.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I am Laxman Kumar — an author, youth-focused creator, and the founder of The Insight
              Room Writes. Everything I write and build comes from one simple belief: where you
              begin never has to define how far your thoughts can travel.
            </p>
          </div>
          <div className="lg:col-span-5">
            <PortraitPlaceholder
              imageUrl={assets?.about_portrait_url || assets?.hero_portrait_url}
              alt="Laxman Kumar portrait"
              className="aspect-[4/5] w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Personal Journey Timeline */}
      <section className="py-24 px-5 sm:px-8 bg-surface/40">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Journey</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
              The Path So Far
            </h2>
          </div>
          <div className="space-y-8 border-l border-primary/30 pl-6 sm:pl-10">
            {JOURNEY_TIMELINE.map((item) => (
              <div key={item.title} className="relative space-y-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-background"
                />
                <p className="text-xs uppercase tracking-[0.22em] text-primary">{item.phase}</p>
                <h3 className="font-serif text-2xl sm:text-3xl text-foreground">{item.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Author Journey, Vision */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="editorial-card rounded-sm p-8 space-y-4">
            <GraduationCap className="w-6 h-6 text-primary" />
            <h3 className="font-serif text-2xl text-foreground">Education</h3>
            <p className="text-sm text-foreground font-medium">Indus University, Ahmedabad</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Integrated MBA in Finance — Completed June 2026.
            </p>
          </div>

          <div className="editorial-card rounded-sm p-8 space-y-4">
            <BookOpen className="w-6 h-6 text-primary" />
            <h3 className="font-serif text-2xl text-foreground">Author Journey</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Writing <em className="text-foreground">21 Ke Baad Kya?</em> began as a way to make
              sense of my own post-college questions — and grew into a book for every young person
              standing at life's crossroads.
            </p>
          </div>

          <div className="editorial-card rounded-sm p-8 space-y-4">
            <Compass className="w-6 h-6 text-primary" />
            <h3 className="font-serif text-2xl text-foreground">Vision</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To inspire young people through books, speaking, content and social initiatives, and
              create ideas that become a source of hope and direction for others.
            </p>
          </div>
        </div>
      </section>

      {/* Connection CTA */}
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6 rounded-sm border border-primary/25 bg-card p-10 sm:p-14">
          <h2 className="font-serif text-3xl sm:text-5xl text-foreground">
            Let's Build a Meaningful Conversation.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Whether you're a reader, a student leader, or a collaborator — I'd be glad to hear from
            you.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors"
            >
              Let's Connect <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-border text-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:border-primary transition-colors"
            >
              Explore My Work
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}