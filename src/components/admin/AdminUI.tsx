import type { ReactNode } from "react";

export function AdminPage({ title, description, actions, children }: { title: string; description?: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
        <div className="min-w-0">
          <h1 className="font-serif text-4xl text-foreground">{title}</h1>
          {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full px-3.5 py-2.5 rounded-sm bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:border-primary";
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.14em] hover:bg-gold-light transition-colors disabled:opacity-60";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-border text-xs font-semibold uppercase tracking-[0.14em] text-foreground hover:border-primary transition-colors disabled:opacity-60";
export const btnDanger =
  "inline-flex items-center justify-center gap-2 px-3 py-2 rounded-sm border border-destructive/40 text-xs text-destructive hover:bg-destructive/10 transition-colors";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
      {children}
      {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="rounded-sm border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">{children}</div>;
}