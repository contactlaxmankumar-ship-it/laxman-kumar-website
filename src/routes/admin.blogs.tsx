import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CrudManager } from "@/components/admin/CrudManager";
import { EmptyState, btnDanger, btnGhost, btnPrimary } from "@/components/admin/AdminUI";
import { BLOG_CATEGORIES } from "@/lib/site-data";
import { db, readingTime, slugify } from "@/lib/admin";

export const Route = createFileRoute("/admin/blogs")({ component: BlogsAdmin });

function BlogsAdmin() {
  const [tab, setTab] = useState<"articles" | "comments">("articles");
  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <button type="button" className={tab === "articles" ? btnPrimary : btnGhost} onClick={() => setTab("articles")}>Articles</button>
        <button type="button" className={tab === "comments" ? btnPrimary : btnGhost} onClick={() => setTab("comments")}>Comment moderation</button>
      </div>
      {tab === "articles" ? (
        <CrudManager table="articles" title="Blog Articles" description="Write in Markdown: ## heading, **bold**, *italic*, > quote, - list, [link](https://...)." orderBy="created_at" ascending={false} invalidate={["articles"]}
          columns={["title", "category", "status", "featured"]}
          beforeSave={(v, existing) => {
            const content = String(v["content"] ?? "");
            const status = String(v["status"] ?? "draft");
            const wasPublished = existing?.["published_at"];
            return {
              ...v,
              slug: slugify(String(v["slug"] || v["title"] || "")),
              reading_time_minutes: readingTime(content),
              published_at: status === "published" ? (wasPublished ?? new Date().toISOString()) : (wasPublished ?? null),
              updated_at: new Date().toISOString(),
            };
          }}
          fields={[
            { name: "title", label: "Title", type: "text", required: true },
            { name: "slug", label: "URL slug", type: "text", hint: "Leave empty to create from the title." },
            { name: "category", label: "Category", type: "select", options: BLOG_CATEGORIES },
            { name: "status", label: "Status", type: "select", options: ["draft", "published"] },
            { name: "featured", label: "Featured article", type: "boolean" },
            { name: "cover_image_url", label: "Cover image", type: "image" },
            { name: "excerpt", label: "Short excerpt", type: "textarea", required: true },
            { name: "content", label: "Article content (Markdown)", type: "markdown", required: true },
          ]} />
      ) : <Comments />}
    </div>
  );
}

type Comment = { id: string; author_name: string; author_email: string; content: string; status: string; created_at: string; articles: { title: string } | null };

function Comments() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "comments"],
    queryFn: async () => {
      const { data, error } = await db.from("article_comments").select("*, articles(title)").order("created_at", { ascending: false }).limit(300);
      if (error) throw error;
      return (data ?? []) as Comment[];
    },
  });
  const act = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string | null }) => {
      const q = status ? db.from("article_comments").update({ status }).eq("id", id) : db.from("article_comments").delete().eq("id", id);
      const { error } = await q;
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Updated."); void qc.invalidateQueries({ queryKey: ["admin", "comments"] }); void qc.invalidateQueries({ queryKey: ["article_comments"] }); },
    onError: () => toast.error("Could not update comment."),
  });
  if (isLoading) return <p className="text-sm text-muted-foreground">Loading...</p>;
  if (!data?.length) return <EmptyState>No comments yet.</EmptyState>;
  return (
    <div className="space-y-3">
      {data.map((c) => (
        <div key={c.id} className="rounded-sm border border-border bg-card p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-foreground font-semibold">{c.author_name} <span className="text-muted-foreground font-normal">· {c.author_email}</span></span>
            <span className={c.status === "approved" ? "text-primary" : "text-muted-foreground"}>{c.status} · {new Date(c.created_at).toLocaleDateString()}</span>
          </div>
          <p className="text-xs text-muted-foreground">On: {c.articles?.title ?? "Deleted article"}</p>
          <p className="text-sm text-foreground">{c.content}</p>
          <div className="flex gap-2">
            {c.status !== "approved" && <button type="button" className={btnPrimary} onClick={() => act.mutate({ id: c.id, status: "approved" })}>Approve</button>}
            {c.status !== "rejected" && <button type="button" className={btnGhost} onClick={() => act.mutate({ id: c.id, status: "rejected" })}>Hide</button>}
            <button type="button" className={btnDanger} onClick={() => { if (window.confirm("Delete this comment?")) act.mutate({ id: c.id, status: null }); }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}