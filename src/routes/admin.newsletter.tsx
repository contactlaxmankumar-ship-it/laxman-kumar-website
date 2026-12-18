import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AdminPage, EmptyState, btnDanger, btnGhost, inputClass } from "@/components/admin/AdminUI";
import { db, downloadCsv } from "@/lib/admin";

export const Route = createFileRoute("/admin/newsletter")({ component: Newsletter });

type Sub = { id: string; email: string; marketing_consent: boolean; status: string; created_at: string; unsubscribe_token: string };

function Newsletter() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("subscribed");
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "newsletter"],
    queryFn: async () => {
      const { data, error } = await db.from("newsletter_subscribers").select("*").order("created_at", { ascending: false }).limit(10000);
      if (error) throw error;
      return (data ?? []) as Sub[];
    },
  });
  const act = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Sub> | null }) => {
      const { error } = patch ? await db.from("newsletter_subscribers").update(patch).eq("id", id) : await db.from("newsletter_subscribers").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Updated."); void qc.invalidateQueries({ queryKey: ["admin", "newsletter"] }); },
    onError: () => toast.error("Could not update."),
  });
  const rows = useMemo(() => (data ?? []).filter((s) => (status === "All" || s.status === status) && s.email.includes(q.trim().toLowerCase())), [data, q, status]);
  const exportRows = rows.map((s) => ({ email: s.email, status: s.status, marketing_consent: s.marketing_consent, subscribed_on: s.created_at, unsubscribe_link: `${window.location.origin}/unsubscribe?token=${s.unsubscribe_token}` }));

  return (
    <AdminPage title="Newsletter Subscribers" description={`${(data ?? []).filter((s) => s.status === "subscribed").length} active subscribers. The export includes each person's personal unsubscribe link for your weekly letter.`}
      actions={<button type="button" className={btnGhost} onClick={() => downloadCsv("newsletter-subscribers.csv", exportRows)}>Export CSV</button>}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input className={inputClass} placeholder="Search email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search subscribers" />
        <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status"><option value="All">All</option><option value="subscribed">Subscribed</option><option value="unsubscribed">Unsubscribed</option></select>
      </div>
      {isLoading ? <p className="text-sm text-muted-foreground">Loading...</p> : !rows.length ? <EmptyState>No subscribers match.</EmptyState> : (
        <div className="rounded-sm border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-[0.12em] text-muted-foreground"><tr><th className="px-4 py-3">Email</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Offers consent</th><th className="px-4 py-3">Since</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
            <tbody>{rows.map((s) => (
              <tr key={s.id} className="border-t border-border">
                <td className="px-4 py-3 text-foreground">{s.email}</td><td className="px-4 py-3">{s.status}</td><td className="px-4 py-3">{s.marketing_consent ? "Yes" : "No"}</td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3"><div className="flex justify-end gap-2">
                  {s.status === "subscribed" && <button type="button" className={btnGhost} onClick={() => act.mutate({ id: s.id, patch: { status: "unsubscribed" } })}>Unsubscribe</button>}
                  <button type="button" className={btnDanger} onClick={() => { if (window.confirm("Remove this subscriber permanently?")) act.mutate({ id: s.id, patch: null }); }}>Remove</button>
                </div></td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
    </AdminPage>
  );
}