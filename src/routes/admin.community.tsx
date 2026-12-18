import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AdminPage, EmptyState, btnDanger, btnGhost, inputClass } from "@/components/admin/AdminUI";
import { COMMUNITY_AGE_GROUPS, COMMUNITY_INTERESTS } from "@/lib/site-data";
import { db, downloadCsv } from "@/lib/admin";

export const Route = createFileRoute("/admin/community")({ component: Community });

type Member = { id: string; full_name: string; email: string; age_group: string; city: string; area_of_interest: string; whatsapp_number: string | null; newsletter_consent: boolean; membership_tier: string; created_at: string };

function Community() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const [age, setAge] = useState("All");
  const [interest, setInterest] = useState("All");
  const [city, setCity] = useState("");
  const [selected, setSelected] = useState<Member | null>(null);
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "community_members"],
    queryFn: async () => {
      const { data, error } = await db.from("community_members").select("*").order("created_at", { ascending: false }).limit(5000);
      if (error) throw error;
      return (data ?? []) as Member[];
    },
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await db.from("community_members").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Registration deleted."); setSelected(null); void qc.invalidateQueries({ queryKey: ["admin", "community_members"] }); },
    onError: () => toast.error("Could not delete."),
  });
  const weekAgo = Date.now() - 7 * 864e5;
  const rows = useMemo(() => (data ?? []).filter((m) => {
    const t = q.trim().toLowerCase();
    return (age === "All" || m.age_group === age) && (interest === "All" || m.area_of_interest === interest) &&
      (!city.trim() || m.city.toLowerCase().includes(city.trim().toLowerCase())) &&
      (!t || m.full_name.toLowerCase().includes(t) || m.email.toLowerCase().includes(t));
  }), [data, q, age, interest, city]);
  const newCount = (data ?? []).filter((m) => new Date(m.created_at).getTime() > weekAgo).length;

  return (
    <AdminPage title="Community Members" description={`${data?.length ?? 0} members · ${newCount} new in the last 7 days. Private — never shown publicly.`}
      actions={<button type="button" className={btnGhost} onClick={() => downloadCsv("community-members.csv", rows)}>Export CSV</button>}>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input className={inputClass} placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search members" />
        <input className={inputClass} placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} aria-label="Filter by city" />
        <select className={inputClass} value={age} onChange={(e) => setAge(e.target.value)} aria-label="Filter by age group"><option>All</option>{COMMUNITY_AGE_GROUPS.map((a) => <option key={a}>{a}</option>)}</select>
        <select className={inputClass} value={interest} onChange={(e) => setInterest(e.target.value)} aria-label="Filter by interest"><option>All</option>{COMMUNITY_INTERESTS.map((a) => <option key={a}>{a}</option>)}</select>
      </div>
      {selected && (
        <div className="rounded-sm border border-primary/30 bg-card p-6 space-y-2 text-sm">
          <h2 className="font-serif text-2xl text-foreground">{selected.full_name}</h2>
          <p className="text-muted-foreground">{selected.email}{selected.whatsapp_number ? ` · WhatsApp ${selected.whatsapp_number}` : ""}</p>
          <p className="text-foreground">{selected.age_group} years · {selected.city} · {selected.area_of_interest}</p>
          <p className="text-muted-foreground">Newsletter consent: {selected.newsletter_consent ? "Yes" : "No"} · Tier: {selected.membership_tier} · Registered {new Date(selected.created_at).toLocaleString()}</p>
          <div className="flex gap-2 pt-2">
            <button type="button" className={btnGhost} onClick={() => setSelected(null)}>Close</button>
            <button type="button" className={btnDanger} onClick={() => { if (window.confirm("Delete this registration permanently?")) del.mutate(selected.id); }}>Delete registration</button>
          </div>
        </div>
      )}
      {isLoading ? <p className="text-sm text-muted-foreground">Loading...</p> : !rows.length ? <EmptyState>No members match.</EmptyState> : (
        <div className="rounded-sm border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-[0.12em] text-muted-foreground"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">City</th><th className="px-4 py-3">Age</th><th className="px-4 py-3">Interest</th><th className="px-4 py-3">Registered</th></tr></thead>
            <tbody>{rows.map((m) => (
              <tr key={m.id} className="border-t border-border cursor-pointer hover:bg-surface" onClick={() => setSelected(m)}>
                <td className="px-4 py-3 text-foreground">{m.full_name}{new Date(m.created_at).getTime() > weekAgo && <span className="ml-2 text-[10px] uppercase text-primary">New</span>}</td>
                <td className="px-4 py-3">{m.city}</td><td className="px-4 py-3">{m.age_group}</td><td className="px-4 py-3">{m.area_of_interest}</td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(m.created_at).toLocaleDateString()}</td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
    </AdminPage>
  );
}