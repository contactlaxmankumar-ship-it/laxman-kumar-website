import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { submitComment } from "@/lib/submissions.functions";
import { commentSchema } from "@/lib/forms";
import { toast } from "sonner";
import { ArrowLeft, Clock, Share2, MessageSquare } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

export const Route = createFileRoute("/thoughts/$slug")({
  head: () => ({
    meta: [
      { title: "Article — My Thoughts | Laxman Kumar" },
      { name: "description", content: "Read essays and reflections by Laxman Kumar." },
      { property: "og:title", content: "My Thoughts — Laxman Kumar" },
      { property: "og:description", content: "Read essays and reflections by Laxman Kumar." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticleDetailPage,
});


function ArticleDetailPage() {
  const { slug } = Route.useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const sendComment = useServerFn(submitComment);

  const { data: article, isLoading } = useQuery({
    queryKey: ["article", slug],
    queryFn: async () => {
      if (!isSupabaseConfigured) return null;
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const { data: comments } = useQuery({
    queryKey: ["article_comments", article?.id],
    enabled: Boolean(article?.id),
    queryFn: async () => {
      if (!article) return [];
      const { data, error } = await supabase
        .from("article_comments")
        .select("id, author_name, content, created_at")
        .eq("article_id", article.id)
        .eq("status", "approved")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: article?.title ?? "Laxman Kumar", url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Article link copied to clipboard.");
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!article) return;
    const parsed = commentSchema.safeParse({
      article_id: article.id,
      author_name: name,
      author_email: email,
      content,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your comment.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await sendComment({ data: parsed.data });
      if (!res.ok) { toast.error(res.error); return; }
      setName("");
      setEmail("");
      setContent("");
      toast.success("Thank you. Your comment has been submitted for moderation.");
    } catch {
      toast.error("Could not submit comment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <article className="pt-32 pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/thoughts"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to My Thoughts
          </Link>

          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading article...</p>
          ) : !article ? (
            <div className="rounded-sm border border-border bg-card p-10 text-center space-y-4">
              <h1 className="font-serif text-3xl text-foreground">Article not found</h1>
              <p className="text-sm text-muted-foreground">
                This article may have been moved or is not published yet.
              </p>
              <Link to="/thoughts" className="text-xs uppercase tracking-[0.18em] text-primary">
                Browse all articles
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.22em] text-primary">
                  {article.category}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-foreground">
                  {article.title}
                </h1>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-muted-foreground border-y border-border py-3">
                  <div className="flex items-center gap-4">
                    <span>By Laxman Kumar</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {article.reading_time_minutes} min read
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-primary hover:text-gold-light"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </button>
                </div>
              </div>

              {article.cover_image_url && (
                <img
                  src={article.cover_image_url}
                  alt={article.title}
                  className="w-full rounded-sm border border-border object-cover max-h-[460px]"
                />
              )}

              <div className="article-body text-base text-foreground/90 leading-8">
                <ReactMarkdown>{article.content}</ReactMarkdown>
              </div>

              <div className="gold-divider my-12" />

              {/* Comments */}
              <section className="space-y-8">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <h2 className="font-serif text-3xl text-foreground">
                    Comments ({comments?.length ?? 0})
                  </h2>
                </div>

                {comments && comments.length > 0 ? (
                  <div className="space-y-4">
                    {comments.map((c) => (
                      <div key={c.id} className="rounded-sm border border-border bg-card p-5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground">{c.author_name}</span>
                          <span className="text-muted-foreground">
                            {new Date(c.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{c.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No approved comments yet. Share your reflection below.
                  </p>
                )}

                <form
                  onSubmit={handleComment}
                  className="rounded-sm border border-border bg-card p-6 sm:p-8 space-y-4"
                >
                  <h3 className="font-serif text-2xl text-foreground">Leave a Comment</h3>
                  <p className="text-xs text-muted-foreground">
                    Comments are moderated before appearing publicly.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email (kept private)"
                      className="px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your thought..."
                    className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-light transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit Comment"}
                  </button>
                </form>
              </section>
            </div>
          )}
        </div>
      </article>
    </PublicLayout>
  );
}