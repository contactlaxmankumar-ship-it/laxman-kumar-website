import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AdminPage, EmptyState } from "@/components/admin/AdminUI";
import { db } from "@/lib/admin";

export const Route = createFileRoute("/admin/dashboard")({ component: Dashboard });

async function count(table: string, filter?: [string, string]) {
  let q = db.from(table).select("id", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  const { count: n } = await q;
  return n ?? 0;
}

function Dashboard() {
  const { data } = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: async () => {
      const since = new Date(Date.now() - 30 * 864e5).toISOString();
      const [enquiries, members, subscribers, published, drafts, resources, pendingComments, recentEnq, recentMembers, newMembers] = await Promise.all([
        count("enquiries"), count("community_members"), count("newsletter_subscribers", ["status", "subscribed"]),
        count("articles", ["status", "published"]), count("articles", ["status", "draft"]), count("community_resources"),
        count("article_comments", ["status", "pending"]),
        db.from("enquiries").select("id, name, purpose, status, created_at").order("created_at", { ascending: false }).limit(5),
        db.from("community_members").select("id, full_name, city, created_at").order("created_at", { ascending: false }).limit(5),
        db.from("community_members").select("created_at").gte("created_at", since).limit(5000),
      ]);
      const days: { day: string; registrations: number }[] = [];
      for (let i = 13; i >= 0; i--) {
        const d = new Date(Date.now() - i * 864e5);
        const key = d.toISOString().slice(0, 10);
        days.push({ day: d.toLocaleDateString(undefined, { day: "numeric", month: "short" }), registrations: ((newMembers.data ?? []) as { created_at: string }[]).filter((m) => m.created_at.slice(0, 10) === key).length });
      }
      return {
        stats: { enquiries, members, subscribers, published, drafts, resources, pendingComments, newMembers: (newMembers.data ?? []).length },
        recentEnq: (recentEnq.data ?? []) as { id: string; name: string; purpose: string; status: string; created_at: string }[],
        recentMembers: (recentMembers.data ?? []) as { id: string; full_name: string; city: string; created_at: string }[],
        days,
      };
    },
  });
  const s = data?.stats;
  const cards: [string, number | undefined, string][] = [
    ["Website enquiries", s?.enquiries, "/admin/enquiries"], ["Community members", s?.members, "/admin/community"], ["New registrations (30 days)", s?.newMembers, "/admin/community"],
    ["Newsletter subscribers", s?.subscribers, "/admin/newsletter"], ["Published articles", s?.published, "/admin/blogs"], ["Draft articles", s?.drafts, "/admin/blogs"],
    ["Resources", s?.resources, "/admin/resources"], ["Comments awaiting review", s?.pendingComments, "/admin/blogs"],
  ];
  return (
    <AdminPage title="Dashboard" description="Overview of your website and community.">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(([label, n, to]) => (
          <Link key={label} to={to} className="editorial-card rounded-sm p-5 space-y-2">
            <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
            <p className="font-serif text-4xl text-foreground">{n ?? "—"}</p>
          </Link>
        ))}
      </div>
      <div className="rounded-sm border border-border bg-card p-6">
        <h2 className="font-serif text-2xl text-foreground mb-4">Community registrations — last 14 days</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.days ?? []}>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} />
              <YAxis allowDecimals={false} stroke="var(--muted-foreground)" fontSize={11} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)" }} />
              <Bar dataKey="registrations" fill="var(--gold)" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">Recent enquiries</h2>
          {!data?.recentEnq.length ? <EmptyState>No enquiries yet.</EmptyState> : data.recentEnq.map((e) => (
            <div key={e.id} className="rounded-sm border border-border bg-card p-4 text-sm grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <span className="truncate text-foreground">{e.name} <span className="text-muted-foreground">· {e.purpose}</span></span>
              <span className="text-xs text-muted-foreground">{e.status}</span>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">Recent registrations</h2>
          {!data?.recentMembers.length ? <EmptyState>No registrations yet.</EmptyState> : data.recentMembers.map((m) => (
            <div key={m.id} className="rounded-sm border border-border bg-card p-4 text-sm grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <span className="truncate text-foreground">{m.full_name} <span className="text-muted-foreground">· {m.city}</span></span>
              <span className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>
    </AdminPage>
  );
}