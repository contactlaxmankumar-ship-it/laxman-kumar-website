import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { db, uploadFile } from "@/lib/admin";
import { Field, btnGhost, btnPrimary, inputClass } from "./AdminUI";

export type SettingField = { name: string; label: string; type: "text" | "textarea" | "boolean" | "image" | "pdf" };

export function SettingsEditor({ settingKey, fields, title }: { settingKey: string; fields: SettingField[]; title: string }) {
  const qc = useQueryClient();
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [uploading, setUploading] = useState(false);
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "setting", settingKey],
    queryFn: async () => {
      const { data, error } = await db.from("site_settings").select("value").eq("key", settingKey).maybeSingle();
      if (error) throw error;
      return ((data?.value ?? {}) as Record<string, unknown>);
    },
  });
  useEffect(() => { if (data) setValues(data); }, [data]);
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await db.from("site_settings").upsert({ key: settingKey, value: { ...data, ...values }, updated_at: new Date().toISOString() });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Saved."); void qc.invalidateQueries({ queryKey: ["site_settings"] }); void qc.invalidateQueries({ queryKey: ["admin", "setting", settingKey] }); },
    onError: () => toast.error("Could not save."),
  });
  const set = (k: string, v: unknown) => setValues((p) => ({ ...p, [k]: v }));
  async function onUpload(f: SettingField, file?: File) {
    if (!file) return;
    setUploading(true);
    try { set(f.name, await uploadFile(f.type === "pdf" ? "media-kit" : "media", file, settingKey)); toast.success("Uploaded — remember to save."); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Upload failed."); }
    finally { setUploading(false); }
  }
  if (isLoading) return <p className="text-sm text-muted-foreground">Loading...</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="rounded-sm border border-border bg-card p-6 space-y-5">
      <h2 className="font-serif text-2xl text-foreground">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map((f) => {
          const v = values[f.name];
          return (
            <div key={f.name} className={f.type === "textarea" ? "md:col-span-2" : ""}>
              <Field label={f.label}>
                {f.type === "textarea" ? <textarea rows={4} className={inputClass} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)} />
                  : f.type === "boolean" ? <input type="checkbox" className="w-5 h-5 accent-primary" checked={v === true} onChange={(e) => set(f.name, e.target.checked)} />
                  : f.type === "text" ? <input className={inputClass} value={String(v ?? "")} onChange={(e) => set(f.name, e.target.value)} />
                  : (
                    <div className="space-y-2">
                      {f.type === "image" && typeof v === "string" && v && <img src={v} alt="" className="h-32 rounded-sm border border-border object-cover" />}
                      {f.type === "pdf" && typeof v === "string" && v && <a href={v} target="_blank" rel="noreferrer" className="text-xs text-primary underline">Current PDF</a>}
                      <div className="flex gap-2">
                        <label className={`${btnGhost} cursor-pointer`}><Upload className="w-4 h-4" />{uploading ? "Uploading..." : v ? "Replace" : "Upload"}
                          <input type="file" className="sr-only" accept={f.type === "pdf" ? "application/pdf" : "image/*"} onChange={(e) => void onUpload(f, e.target.files?.[0])} />
                        </label>
                        {Boolean(v) && <button type="button" className={btnGhost} onClick={() => set(f.name, "")}>Reset to default</button>}
                      </div>
                    </div>
                  )}
              </Field>
            </div>
          );
        })}
      </div>
      <button type="submit" className={btnPrimary} disabled={save.isPending || uploading}>{save.isPending ? "Saving..." : "Save changes"}</button>
    </form>
  );
}