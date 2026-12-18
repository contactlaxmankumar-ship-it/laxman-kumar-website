import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PublicLayout } from "@/components/PublicLayout";
import { unsubscribeNewsletter } from "@/lib/submissions.functions";

export const Route = createFileRoute("/unsubscribe")({
  validateSearch: (s: Record<string, unknown>): { token?: string } => (typeof s["token"] === "string" ? { token: s["token"] } : {}),
  head: () => ({ meta: [{ title: "Unsubscribe — Laxman Kumar" }, { name: "robots", content: "noindex" }] }),
  component: Unsubscribe,
});

function Unsubscribe() {
  const { token } = Route.useSearch();
  const run = useServerFn(unsubscribeNewsletter);
  const [state, setState] = useState<"idle" | "busy" | "done" | string>("idle");
  const go = async () => {
    if (!token) return;
    setState("busy");
    try {
      const res = await run({ data: { token } });
      setState(res.ok ? "done" : res.error);
    } catch { setState("This unsubscribe link is invalid."); }
  };
  return (
    <PublicLayout>
      <section className="pt-40 pb-24 px-5">
        <div className="max-w-lg mx-auto text-center space-y-5 rounded-sm border border-border bg-card p-10">
          <h1 className="font-serif text-4xl text-foreground">Weekly letter</h1>
          {state === "done" ? <p className="text-sm text-muted-foreground">You have been unsubscribed. You will not receive further newsletters.</p>
            : !token ? <p className="text-sm text-muted-foreground">This link is missing its unsubscribe code.</p>
            : <>
                <p className="text-sm text-muted-foreground">Stop receiving the weekly newsletter?</p>
                <button type="button" onClick={() => void go()} disabled={state === "busy"} className="px-6 py-3 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em]">{state === "busy" ? "Please wait..." : "Unsubscribe"}</button>
                {state !== "idle" && state !== "busy" && <p className="text-sm text-destructive">{state}</p>}
              </>}
          <Link to="/" className="block text-xs uppercase tracking-[0.18em] text-primary">Back home</Link>
        </div>
      </section>
    </PublicLayout>
  );
}