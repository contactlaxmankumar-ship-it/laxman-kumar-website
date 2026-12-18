import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Search } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { BLOG_CATEGORIES, usePublishedArticles } from "@/lib/site-data";

export const Route = createFileRoute("/thoughts")({
  head: () => ({
    meta: [
      { title: "My Thoughts — Laxman Kumar" },
      {
        name: "description",
        content:
          "Editorial essays, motivational thoughts, career guidance, and life lessons by Laxman Kumar.",
      },
      { property: "og:title", content: "My Thoughts — Laxman Kumar" },
      {
        property: "og:description",
        content:
          "Essays on youth, career clarity, mindset, books, and personal growth by Laxman Kumar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ThoughtsPage,
});

function ThoughtsPage() {
  const { data: articles, isLoading } = usePublishedArticles();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return (articles ?? []).filter((a) => {
      const matchesCat = selectedCategory === "All" || a.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [articles, search, selectedCategory]);

  const featured = filtered.find((a) => a.featured) ?? filtered[0];
  const rest = featured ? filtered.filter((a) => a.id !== featured.id) : filtered;

  return (
    <PublicLayout>
      <section className="pt-32 pb-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">Editorial Journal</p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-foreground">
            My Thoughts
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl">
            Reflections on career clarity, mindset, personal experiences, books, and building a
            meaningful life after 21.
          </p>

          <div className="pt-4 flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            <div className="flex flex-wrap gap-2">
              {["All", ...BLOG_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-sm text-xs tracking-wide transition-colors border ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground border-primary font-semibold"
                      : "bg-card text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-card border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      <section className="py-16 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading articles...</p>
          ) : filtered.length === 0 ? (
            <div className="rounded-sm border border-border bg-card p-12 text-center space-y-3">
              <h2 className="font-serif text-3xl text-foreground">No published articles yet</h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                {search || selectedCategory !== "All"
                  ? "Try clearing your search or choosing a different category."
                  : "Articles published from the Admin Dashboard will appear here automatically."}
              </p>
            </div>
          ) : (
            <>
              {featured && (
                <Link
                  to="/thoughts/$slug"
                  params={{ slug: featured.slug }}
                  className="editorial-card rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
                >
                  <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-surface border-b lg:border-b-0 lg:border-r border-border overflow-hidden">
                    {featured.cover_image_url ? (
                      <img
                        src={featured.cover_image_url}
                        alt={featured.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[260px] flex items-center justify-center font-serif text-5xl text-primary/35">
                        LK
                      </div>
                    )}
                  </div>
                  <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-primary">
                        <span>Featured</span>
                        <span>·</span>
                        <span>{featured.category}</span>
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl text-foreground group-hover:text-primary transition-colors">
                        {featured.title}
                      </h2>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {featured.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        {featured.reading_time_minutes} min read
                      </span>
                      <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] text-primary">
                        Read Article <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {rest.map((article) => (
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
                          <div className="w-full h-full flex items-center justify-center font-serif text-3xl text-primary/35">
                            LK
                          </div>
                        )}
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <span className="text-[11px] uppercase tracking-[0.16em] text-primary">
                            {article.category}
                          </span>
                          <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                          <span>{article.reading_time_minutes} min read</span>
                          <span className="text-primary uppercase tracking-[0.16em]">Read →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}