import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AdminPage, EmptyState, btnDanger, btnGhost, inputClass } from "@/components/admin/AdminUI";
import { ENQUIRY_CATEGORIES } from "@/lib/site-data";
import { db, downloadCsv } from "@/lib/admin";

export const Route = createFileRoute("/admin/enquiries")({ component: Enquiries });

const STATUSES = ["New", "In Progress", "Replied", "Closed"] as const;
type Enquiry = { id: string; name: string; email: string; organization: string | null; purpose: string; message: string; status: string; admin_notes: string | null; created_at: string };

function Enquiries() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [purpose, setPurpose] = useState("All");
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "enquiries"],
    queryFn: async () => {
      const { data, error } = await db.from("enquiries").select("*").order("created_at", { ascending: false }).limit(1000);
      if (error) throw error;
      return (data ?? []) as Enquiry[];
    },
  });
  const update = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Enquiry> | null }) => {
      const { error } = patch ? await db.from("enquiries").update(patch).eq("id", id) : await db.from("enquiries").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Saved."); void qc.invalidateQueries({ queryKey: ["admin", "enquiries"] }); },
    onError: () => toast.error("Could not save."),
  });
  const rows = useMemo(() => (data ?? []).filter((e) => {
    const t = q.trim().toLowerCase();
    return (status === "All" || e.status === status) && (purpose === "All" || e.purpose === purpose) &&
      (!t || [e.name, e.email, e.organization ?? "", e.message].some((s) => s.toLowerCase().includes(t)));
  }), [data, q, status, purpose]);

  return (
    <AdminPage title="Enquiries" description="Messages from the contact form." actions={<button type="button" className={btnGhost} onClick={() => downloadCsv("enquiries.csv", rows)}>Export CSV</button>}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input className={inputClass} placeholder="Search name, email, message..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search enquiries" />
        <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status"><option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <select className={inputClass} value={purpose} onChange={(e) => setPurpose(e.target.value)} aria-label="Filter by purpose"><option>All</option>{ENQUIRY_CATEGORIES.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      {isLoading ? <p className="text-sm text-muted-foreground">Loading...</p> : !rows.length ? <EmptyState>No enquiries match.</EmptyState> : (
        <div className="space-y-3">
          {rows.map((e) => (
            <details key={e.id} className="rounded-sm border border-border bg-card p-5">
              <summary className="cursor-pointer grid grid-cols-[minmax(0,1fr)_auto] gap-3 items-center">
                <span className="min-w-0"><span className="text-foreground font-medium">{e.name}</span> <span className="text-xs text-muted-foreground">· {e.purpose}</span></span>
                <span className={`text-xs ${e.status === "New" ? "text-primary" : "text-muted-foreground"}`}>{e.status} · {new Date(e.created_at).toLocaleDateString()}</span>
              </summary>
              <div className="mt-4 space-y-3 text-sm">
                <p className="text-muted-foreground"><a className="text-primary" href={`mailto:${e.email}`}>{e.email}</a>{e.organization ? ` · ${e.organization}` : ""}</p>
                <p className="text-foreground whitespace-pre-line">{e.message}</p>
                <div className="flex flex-wrap gap-2 items-center">
                  <select className={`${inputClass} w-auto`} value={e.status} onChange={(ev) => update.mutate({ id: e.id, patch: { status: ev.target.value } })} aria-label="Status">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
                  <button type="button" className={btnDanger} onClick={() => { if (window.confirm("Delete this enquiry?")) update.mutate({ id: e.id, patch: null }); }}>Delete</button>
                </div>
                <textarea className={inputClass} rows={2} placeholder="Private notes" defaultValue={e.admin_notes ?? ""} onBlur={(ev) => { if (ev.target.value !== (e.admin_notes ?? "")) update.mutate({ id: e.id, patch: { admin_notes: ev.target.value } }); }} />
              </div>
            </details>
          ))}
        </div>
      )}
    </AdminPage>
  );
}