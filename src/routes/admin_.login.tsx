import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { z } from "zod";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { checkAdminLogin } from "@/lib/submissions.functions";
import { Field, btnPrimary, inputClass } from "@/components/admin/AdminUI";

export const Route = createFileRoute("/admin_/login")({
  ssr: false,
  head: () => ({ meta: [{ title: "Admin Login — Laxman Kumar" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AdminLogin,
});

const schema = z.object({ email: z.string().trim().email("Enter a valid email."), password: z.string().min(8, "Password must be at least 8 characters.") });

function AdminLogin() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const check = useServerFn(checkAdminLogin);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const { data: setupOpen } = useQuery({
    queryKey: ["admin-setup-open"],
    queryFn: async () => {
      const { data } = await supabase.rpc("admin_setup_open");
      return data === true;
    },
  });

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/admin/dashboard" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Check your details."); return; }
    setBusy(true);
    try {
      const gate = await check();
      if (!gate.allowed) { toast.error("Too many sign-in attempts. Please wait 15 minutes."); return; }
      if (setupOpen) {
        const { data, error } = await supabase.auth.signUp({ ...parsed.data, options: { emailRedirectTo: `${window.location.origin}/admin/login` } });
        if (error) throw error;
        if (!data.session) { setNotice("Check your inbox and confirm your email, then sign in here."); return; }
      } else {
        const { error } = await supabase.auth.signInWithPassword(parsed.data);
        if (error) throw new Error("Incorrect email or password.");
      }
      await qc.invalidateQueries({ queryKey: ["admin-session"] });
      void navigate({ to: "/admin/dashboard" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <Link to="/" className="font-serif text-2xl tracking-[0.18em] text-foreground">LAXMAN KUMAR</Link>
          <p className="text-xs uppercase tracking-[0.24em] text-primary">{setupOpen ? "Create the administrator account" : "Admin sign in"}</p>
        </div>
        <form onSubmit={submit} className="rounded-sm border border-primary/25 bg-card p-8 space-y-5">
          {!isSupabaseConfigured && (
            <div role="status" className="border border-primary/30 bg-primary/5 p-4 text-sm text-muted-foreground">
              Admin access is unavailable until the Supabase project is configured. Add the required environment variables from <code>.env.example</code>, then restart the server.
            </div>
          )}
          {notice ? (
            <p className="text-sm text-foreground">{notice}</p>
          ) : (
            <>
              {setupOpen && <p className="text-xs text-muted-foreground">No administrator exists yet. The first account created here becomes the only administrator, and this setup closes afterwards.</p>}
              <Field label="Email"><input type="email" autoComplete="email" required className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
              <Field label="Password"><input type="password" autoComplete={setupOpen ? "new-password" : "current-password"} required className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
              <button type="submit" disabled={busy || !isSupabaseConfigured} className={`${btnPrimary} w-full`}>{busy ? "Please wait..." : setupOpen ? "Create admin account" : "Sign in"}</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}