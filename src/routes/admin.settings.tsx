import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AdminPage, Field, btnGhost, btnPrimary, inputClass } from "@/components/admin/AdminUI";
import { SettingsEditor } from "@/components/admin/SettingsEditor";
import { uploadFile, useAdminSession } from "@/lib/admin";

export const Route = createFileRoute("/admin/settings")({ component: Settings });

function Settings() {
  return (
    <AdminPage title="Settings" description="Your profile, contact details, social links and site options.">
      <Profile />
      <SettingsEditor settingKey="general" title="Contact, social & site" fields={[
        { name: "contact_email", label: "Contact email", type: "text" },
        { name: "whatsapp_display", label: "WhatsApp (display)", type: "text" },
        { name: "whatsapp_url", label: "WhatsApp link", type: "text" },
        { name: "instagram_url", label: "Instagram", type: "text" },
        { name: "linkedin_url", label: "LinkedIn", type: "text" },
        { name: "facebook_url", label: "Facebook", type: "text" },
        { name: "youtube_url", label: "YouTube", type: "text" },
        { name: "ga_measurement_id", label: "Google Analytics ID (G-XXXX)", type: "text" },
        { name: "show_testimonials", label: "Show testimonials publicly", type: "boolean" },
      ]} />
    </AdminPage>
  );
}

function Profile() {
  const qc = useQueryClient();
  const { data: session } = useAdminSession();
  const uid = session?.user?.id;
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [compact, setCompact] = useState(false);
  const { data } = useQuery({
    queryKey: ["admin", "profile", uid],
    enabled: Boolean(uid),
    queryFn: async () => {
      if (!uid) return null;
      const { data, error } = await supabase.from("profiles").select("*").eq("id", uid).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  useEffect(() => {
    if (!data) return;
    setName(data.display_name);
    setAvatar(data.avatar_url ?? "");
    const prefs = data.preferences as Record<string, unknown> | null;
    setCompact(prefs?.["compact_tables"] === true);
  }, [data]);
  const save = useMutation({
    mutationFn: async () => {
      if (!uid) throw new Error("Not signed in");
      const { error } = await supabase.from("profiles").update({ display_name: name.trim().slice(0, 80), avatar_url: avatar || null, preferences: { compact_tables: compact }, updated_at: new Date().toISOString() }).eq("id", uid);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Profile saved."); void qc.invalidateQueries({ queryKey: ["admin", "profile"] }); },
    onError: () => toast.error("Could not save profile."),
  });
  async function onAvatar(file?: File) {
    if (!file || !uid) return;
    try { setAvatar(await uploadFile("media", file, `avatars/${uid}`)); } catch { toast.error("Upload failed."); }
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="rounded-sm border border-border bg-card p-6 space-y-5">
      <h2 className="font-serif text-2xl text-foreground">Your profile</h2>
      <div className="flex items-center gap-4">
        {avatar ? <img src={avatar} alt="" className="w-16 h-16 rounded-full object-cover border border-border" /> : <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center font-serif text-xl text-primary">{(name || "A").slice(0, 1)}</div>}
        <label className={`${btnGhost} cursor-pointer`}><Upload className="w-4 h-4" /> Avatar<input type="file" accept="image/*" className="sr-only" onChange={(e) => void onAvatar(e.target.files?.[0])} /></label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Display name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} /></Field>
        <Field label="Preference: compact tables"><input type="checkbox" className="w-5 h-5 accent-primary" checked={compact} onChange={(e) => setCompact(e.target.checked)} /></Field>
      </div>
      <button type="submit" className={btnPrimary} disabled={save.isPending}>Save profile</button>
    </form>
  );
}