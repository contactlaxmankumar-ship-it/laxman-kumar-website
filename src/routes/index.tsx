import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Feather,
  Instagram,
  Linkedin,
  Mic,
  Play,
  Sparkles,
  Users,
  Youtube,
  Facebook,
} from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { Book3DShowcase } from "@/components/Book3DShowcase";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { NewsletterSection } from "@/components/NewsletterSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  DEFAULT_COVER_URL,
  DEFAULT_HOMEPAGE,
  VERIFIED_LINKS,
  useBooks,
  useFaqs,
  usePublishedArticles,
  useSiteSettings,
  useSocialPosts,
  useSpeakingTopics,
} from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Laxman Kumar — Author, Youth Influencer & Motivational Speaker" },
      {
        name: "description",
        content:
          "Official website of Laxman Kumar, author of 21 Ke Baad Kya? and founder of The Insight Room Writes. One Thought Can Change a Thousand Lives.",
      },
      { property: "og:title", content: "Laxman Kumar — One Thought Can Change a Thousand Lives." },
      {
        property: "og:description",
        content:
          "Author of 21 Ke Baad Kya?, youth-focused creator, and founder of The Insight Room Writes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WORK_PILLARS = [
  {
    title: "Books & Publications",
    description: "Honest, practical writing for young adults navigating life after 21.",
    icon: BookOpen,
    to: "/work" as const,
  },
  {
    title: "The Insight Room Writes",
    description: "An independent publishing brand and youth-focused content platform.",
    icon: Feather,
    to: "/work" as const,
  },
  {
    title: "Content Creation",
    description: "Daily thoughts, videos, and reflections across Instagram, YouTube, and LinkedIn.",
    icon: Play,
    to: "/work" as const,
  },
  {
    title: "Speaking & Public Engagements",
    description: "Open for college sessions, youth forums, and meaningful conversations.",
    icon: Mic,
    to: "/contact" as const,
  },
];

const COMMUNITY_PILLARS = [
  "Career clarity",
  "Financial awareness",
  "Mindset development",
  "Healthy relationships",
  "Emotional strength",
  "Personal growth",
  "Life guidance",
];

function Index() {
  const { data: settings } = useSiteSettings();
  const { data: books } = useBooks();
  const { data: topics } = useSpeakingTopics();
  const { data: articles } = usePublishedArticles(3);
  const { data: faqs } = useFaqs();
  const { data: socialPosts } = useSocialPosts();

  const hp = settings?.homepage ?? DEFAULT_HOMEPAGE;
  const general = settings?.general;
  const assets = settings?.assets;
  const featuredBook = books?.find((b) => b.is_featured) ?? books?.[0];

  return (
    <PublicLayout>
      {/* Section 1: Cinematic Hero */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-5 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklab,var(--gold)_12%,transparent),transparent_55%)]"
        />
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-primary font-medium">
              {hp.hero_eyebrow}
            </p>
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] text-foreground">
              {hp.hero_title}
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl gold-text-gradient">
              "{hp.hero_tagline}"
            </p>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
              {hp.hero_intro}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors"
              >
                Let's Connect <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm border border-border text-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:border-primary hover:text-primary transition-colors"
              >
                Explore My Journey
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <PortraitPlaceholder
              imageUrl={assets?.hero_portrait_url}
              alt="Laxman Kumar"
              className="aspect-[4/5] w-full max-w-md mx-auto shadow-2xl shadow-background"
            />
          </motion.div>
        </div>

        <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
          <ChevronDown className="w-4 h-4 text-primary animate-bounce" />
        </div>
      </section>

      <div className="gold-divider" />

      {/* Section 2: Introduction */}
      <section className="py-24 px-5 sm:px-8 bg-surface/50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground">
            {hp.intro_heading}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {hp.intro_body}
          </p>
          <div className="pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary hover:text-gold-light transition-colors"
            >
              Discover My Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Featured Book */}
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
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Published Book</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground">
              {featuredBook?.title ?? "21 Ke Baad Kya?"}
            </h2>
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
              By {featuredBook?.author ?? "Laxman Kumar"}
            </p>
            <p className="text-base text-foreground/90 leading-relaxed">
              {featuredBook?.short_intro ??
                "A candid, practical companion for young adults standing at the crossroads of career, identity, and purpose."}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {featuredBook?.description}
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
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

      {/* Section 4: My Work */}
      <section className="py-24 px-5 sm:px-8 bg-surface/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-primary mb-2">Portfolio</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
                My Work
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary hover:text-gold-light"
            >
              Explore All Work <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="editorial-card rounded-sm p-7 flex flex-col justify-between min-h-[240px] group"
                >
                  <div className="w-11 h-11 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2 mt-8">
                    <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Speaking Topics */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">
              Speaking &amp; Sessions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
              Speaking Topics
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Open to invitations from colleges, youth forums, and student communities for honest,
              practical conversations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(topics ?? []).map((topic, idx) => (
              <div key={topic.id} className="editorial-card rounded-sm p-7 space-y-3">
                <span className="text-xs font-semibold tracking-[0.22em] text-primary">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl text-foreground">{topic.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{topic.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors"
            >
              Invite Me to Speak <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Latest Thoughts */}
      <section className="py-24 px-5 sm:px-8 bg-surface/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-primary mb-2">Editorial</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
                Latest Thoughts
              </h2>
            </div>
            <Link
              to="/thoughts"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary hover:text-gold-light"
            >
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {articles && articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  to="/thoughts/$slug"
                  params={{ slug: article.slug }}
                  className="editorial-card rounded-sm overflow-hidden flex flex-col group"
                >
                  <div className="aspect-[16/10] bg-surface border-b border-border overflow-hidden">
                    {article.cover_image_url ? (
                      <img
                        src={article.cover_image_url}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-primary/40 font-serif text-3xl">
                        LK
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-primary">
                        <span>{article.category}</span>
                        <span className="text-muted-foreground">
                          {article.reading_time_minutes} min read
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-primary">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-border bg-card p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-foreground">New essays are on the way.</p>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Published articles from the Admin CMS appear here automatically. Subscribe below to
                get notified as soon as new pieces go live.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Section 7: Social Media */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-primary mb-2">
                Connect Online
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
                Follow the Journey
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: "Instagram",
                handle: "@laxmankumar.in",
                url: general?.instagram_url || VERIFIED_LINKS.instagram,
                icon: Instagram,
              },
              {
                name: "YouTube",
                handle: "@TheInsightRoomwrites",
                url: general?.youtube_url || VERIFIED_LINKS.youtube,
                icon: Youtube,
              },
              {
                name: "LinkedIn",
                handle: "Laxman Kumar",
                url: general?.linkedin_url || VERIFIED_LINKS.linkedin,
                icon: Linkedin,
              },
              {
                name: "Facebook",
                handle: "Official Page",
                url: general?.facebook_url || VERIFIED_LINKS.facebook,
                icon: Facebook,
              },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-card rounded-sm p-6 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-sm border border-primary/30 bg-primary/10 flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-serif text-xl text-foreground">{social.name}</p>
                      <p className="text-xs text-muted-foreground">{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              );
            })}
          </div>

          {socialPosts && socialPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {socialPosts.slice(0, 6).map((post) => (
                <a
                  key={post.id}
                  href={post.post_url}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-card rounded-sm p-5 space-y-3 group"
                >
                  <span className="text-[10px] uppercase tracking-[0.22em] text-primary">
                    {post.platform}
                  </span>
                  <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  {post.caption && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{post.caption}</p>
                  )}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 8: Youth Community */}
      <section className="py-24 px-5 sm:px-8 bg-surface/60 border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">
              A Youth-Focused Initiative Under The Insight Room Writes
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground">
              BE PART OF SOMETHING MEANINGFUL.
            </h2>
            <p className="text-sm uppercase tracking-[0.18em] text-primary/90">
              THE INSIGHT ROOM YOUTH COMMUNITY · AGES 18–30
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              A free, purpose-driven community for young people seeking clarity, discipline, and
              practical resources for life after 21.
            </p>
            <div className="pt-2">
              <Link
                to="/community"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors"
              >
                Join the Community <Users className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMMUNITY_PILLARS.map((pillar) => (
              <div
                key={pillar}
                className="rounded-sm border border-border bg-card px-4 py-3.5 flex items-center gap-3"
              >
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-foreground">{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Newsletter */}
      <NewsletterSection />

      {/* Section 10: FAQ */}
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Questions</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {(faqs ?? []).map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="rounded-sm border border-border bg-card px-6"
              >
                <AccordionTrigger className="font-serif text-xl text-left text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Section 11: Contact CTA */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="gold-divider mb-12" />
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground">
            EVERY MEANINGFUL CONNECTION STARTS WITH A CONVERSATION.
          </h2>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.22em] hover:bg-gold-light transition-colors"
            >
              Let's Connect <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
