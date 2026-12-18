import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { db, uploadFile } from "@/lib/admin";
import { AdminPage, EmptyState, Field, btnDanger, btnGhost, btnPrimary, inputClass } from "./AdminUI";

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "textarea" | "markdown" | "number" | "boolean" | "select" | "image" | "file" | "url";
  options?: readonly string[];
  required?: boolean;
  hint?: string;
};

type Row = Record<string, unknown> & { id: string };

export function CrudManager({
  table, title, description, fields, columns, orderBy = "sort_order", ascending = true, invalidate = [], beforeSave, bucket = "media",
}: {
  table: string;
  title: string;
  description?: string;
  fields: FieldDef[];
  columns: string[];
  orderBy?: string;
  ascending?: boolean;
  invalidate?: string[];
  beforeSave?: (values: Record<string, unknown>, existing: Row | null) => Record<string, unknown>;
  bucket?: "media" | "resources";
}) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Row | null>(null);
  const [creating, setCreating] = useState(false);
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [uploading, setUploading] = useState(false);

  const { data: rows, isLoading, error } = useQuery({
    queryKey: ["admin", table],
    queryFn: async () => {
      const { data, error } = await db.from(table).select("*").order(orderBy, { ascending }).limit(500);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  const refresh = () => {
    void qc.invalidateQueries({ queryKey: ["admin", table] });
    for (const k of invalidate) void qc.invalidateQueries({ queryKey: [k] });
  };

  const save = useMutation({
    mutationFn: async () => {
      for (const f of fields) {
        const v = values[f.name];
        if (f.required && (v === undefined || v === null || String(v).trim() === "")) throw new Error(`${f.label} is required.`);
      }
      const payload = beforeSave ? beforeSave(values, editing) : values;
      const { error } = editing
        ? await db.from(table).update(payload).eq("id", editing.id)
        : await db.from(table).insert(payload);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Saved."); close(); refresh(); },
    onError: (e: Error) => toast.error(e.message || "Could not save."),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db.from(table).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Deleted."); refresh(); },
    onError: (e: Error) => toast.error(e.message || "Could not delete."),
  });

  function open(row: Row | null) {
    const initial: Record<string, unknown> = {};
    for (const f of fields) {
      initial[f.name] = row ? row[f.name] : f.type === "boolean" ? false : f.type === "number" ? 0 : f.type === "select" ? f.options?.[0] ?? "" : "";
    }
    setValues(initial);
    setEditing(row);
    setCreating(!row);
  }
  function close() { setEditing(null); setCreating(false); }
  const set = (k: string, v: unknown) => setValues((p) => ({ ...p, [k]: v }));

  async function onUpload(name: string, file: File | undefined) {
    if (!file) return;
    setUploading(true);
    try {
      set(name, await uploadFile(bucket, file, table));
      toast.success("File uploaded.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  const formOpen = creating || editing !== null;

  return (
    <AdminPage title={title} {...(description ? { description } : {})} actions={<button type="button" className={btnPrimary} onClick={() => open(null)}><Plus className="w-4 h-4" /> Add new</button>}>
      {formOpen && (
        <form
          onSubmit={(e) => { e.preventDefault(); save.mutate(); }}
          className="rounded-sm border border-primary/30 bg-card p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-foreground">{editing ? "Edit entry" : "New entry"}</h2>
            <button type="button" onClick={close} aria-label="Close form" className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fields.map((f) => {
              const v = values[f.name];
              const wide = f.type === "textarea" || f.type === "markdown";
              return (
                <div key={f.name} className={wide ? "md:col-span-2" : ""}>
                  <Field label={`${f.label}${f.required ? " *" : ""}`} {...(f.hint ? { hint: f.hint } : {})}>
                    {f.type === "textarea" || f.type === "markdown" ? (
                      <textarea rows={f.type === "markdown" ? 16 : 4} className={`${inputClass} ${f.type === "markdown" ? "font-mono text-[13px] leading-6" : ""}`} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)} />
                    ) : f.type === "boolean" ? (
                      <input type="checkbox" className="w-5 h-5 accent-primary" checked={v === true} onChange={(e) => set(f.name, e.target.checked)} />
                    ) : f.type === "select" ? (
                      <select className={inputClass} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)}>
                        {(f.options ?? []).map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : f.type === "number" ? (
                      <input type="number" className={inputClass} value={Number(v ?? 0)} onChange={(e) => set(f.name, Number(e.target.value))} />
                    ) : f.type === "image" || f.type === "file" ? (
                      <div className="space-y-2">
                        {f.type === "image" && typeof v === "string" && v && <img src={v} alt="" className="h-28 rounded-sm border border-border object-cover" />}
                        {f.type === "file" && typeof v === "string" && v && <a href={v} target="_blank" rel="noreferrer" className="text-xs text-primary underline">Current file</a>}
                        <div className="flex flex-wrap gap-2">
                          <label className={`${btnGhost} cursor-pointer`}>
                            <Upload className="w-4 h-4" /> {uploading ? "Uploading..." : v ? "Replace" : "Upload"}
                            <input type="file" className="sr-only" accept={f.type === "image" ? "image/*" : "application/pdf,image/*"} onChange={(e) => void onUpload(f.name, e.target.files?.[0])} />
                          </label>
                          {Boolean(v) && <button type="button" className={btnDanger} onClick={() => set(f.name, null)}>Remove</button>}
                        </div>
                      </div>
                    ) : (
                      <input type={f.type === "url" ? "url" : "text"} className={inputClass} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)} />
                    )}
                  </Field>
                </div>
              );
            })}
          </div>
          <div className="flex gap-3">
            <button type="submit" className={btnPrimary} disabled={save.isPending || uploading}>{save.isPending ? "Saving..." : "Save"}</button>
            <button type="button" className={btnGhost} onClick={close}>Cancel</button>
          </div>
        </form>
      )}

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : error ? (
        <EmptyState>Could not load entries. Please refresh.</EmptyState>
      ) : !rows?.length ? (
        <EmptyState>No entries yet. Use “Add new” to create the first one.</EmptyState>
      ) : (
        <div className="rounded-sm border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-[0.12em] text-muted-foreground">
              <tr>{columns.map((c) => <th key={c} className="px-4 py-3 font-medium">{fields.find((f) => f.name === c)?.label ?? c}</th>)}<th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  {columns.map((c) => {
                    const v = r[c];
                    return <td key={c} className="px-4 py-3 text-foreground max-w-xs truncate">{typeof v === "boolean" ? (v ? "Yes" : "No") : String(v ?? "—")}</td>;
                  })}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button type="button" className={btnGhost} onClick={() => open(r)} aria-label="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                      <button type="button" className={btnDanger} aria-label="Delete" onClick={() => { if (window.confirm("Delete this entry permanently?")) remove.mutate(r.id); }}><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminPage>
  );
}