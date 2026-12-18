import { useEffect, useState } from "react";
import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Menu, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAdminSession } from "@/lib/admin";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({ meta: [{ title: "Admin — Laxman Kumar" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AdminLayout,
});

const NAV = [
  ["Dashboard", "/admin/dashboard"], ["Pages", "/admin/pages"], ["Blogs", "/admin/blogs"], ["Projects", "/admin/projects"],
  ["Books", "/admin/books"], ["Speaking", "/admin/speaking"], ["Achievements", "/admin/achievements"], ["Community", "/admin/community"],
  ["Resources", "/admin/resources"], ["Newsletter", "/admin/newsletter"], ["Enquiries", "/admin/enquiries"], ["Social Feed", "/admin/social"],
  ["Media Kit", "/admin/media-kit"], ["Testimonials", "/admin/testimonials"], ["FAQs", "/admin/faqs"], ["Settings", "/admin/settings"],
] as const;

function AdminLayout() {
  const { data, isLoading } = useAdminSession();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !data?.user) void navigate({ to: "/admin/login" });
  }, [isLoading, data, navigate]);
  useEffect(() => setOpen(false), [pathname]);

  if (isLoading || !data?.user) {
    return <div className="min-h-screen flex items-center justify-center text-sm text-muted-foreground">Checking access...</div>;
  }

  const signOut = async () => {
    await supabase.auth.signOut();
    qc.clear();
    void navigate({ to: "/admin/login" });
  };

  if (!data.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md text-center space-y-4 rounded-sm border border-border bg-card p-10">
          <h1 className="font-serif text-3xl text-foreground">Access restricted</h1>
          <p className="text-sm text-muted-foreground">This account does not have administrator permission.</p>
          <button type="button" onClick={() => void signOut()} className="text-xs uppercase tracking-[0.16em] text-primary">Sign out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className={`${open ? "fixed inset-0 z-50" : "hidden"} lg:static lg:block bg-sidebar border-r border-sidebar-border`}>
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-6 py-6">
            <Link to="/" className="font-serif text-xl tracking-[0.16em] text-foreground">LAXMAN KUMAR</Link>
            <button type="button" className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="w-5 h-5" /></button>
          </div>
          <p className="px-6 pb-3 text-[10px] uppercase tracking-[0.24em] text-primary">Admin CMS</p>
          <nav className="flex-1 overflow-y-auto px-3 space-y-0.5" aria-label="Admin navigation">
            {NAV.map(([label, to]) => (
              <Link key={to} to={to} className={`block px-3 py-2 rounded-sm text-sm transition-colors ${pathname === to ? "bg-sidebar-accent text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-sidebar-border space-y-2">
            <p className="text-xs text-muted-foreground truncate">{data.user.email}</p>
            <button type="button" onClick={() => void signOut()} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-primary">
              <LogOut className="w-3.5 h-3.5" /> Sign out
            </button>
          </div>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="lg:hidden flex items-center justify-between px-5 py-4 border-b border-border">
          <span className="font-serif text-lg tracking-[0.14em]">ADMIN</span>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="w-6 h-6" /></button>
        </div>
        <main className="px-5 sm:px-10 py-10 max-w-6xl"><Outlet /></main>
      </div>
    </div>
  );
}