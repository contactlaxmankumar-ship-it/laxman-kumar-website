import { useState, useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Menu,
  X,
  ArrowUp,
  MessageCircle,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Mail,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DEFAULT_INSIGHT_ROOM_LOGO_URL, VERIFIED_LINKS, useSiteSettings } from "@/lib/site-data";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";

const NAV_ITEMS = [
  { label: "Home", to: "/" as const },
  { label: "About", to: "/about" as const },
  { label: "My Work", to: "/work" as const },
  { label: "Thoughts", to: "/thoughts" as const },
  { label: "Community", to: "/community" as const },
  { label: "Media Kit", to: "/media-kit" as const },
];

export function PublicLayout({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { data: settings } = useSiteSettings();
  const general = settings?.general;
  const assets = settings?.assets;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border py-3.5 shadow-lg shadow-background/40"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 group"
            aria-label="Laxman Kumar home"
          >
            <img
              src={assets?.insight_room_logo_url || DEFAULT_INSIGHT_ROOM_LOGO_URL}
              alt="The Insight Room Writes"
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-sm object-contain bg-black border border-primary/50 shadow-[0_0_18px_rgba(198,161,91,0.18)]"
              loading="eager"
            />
            <span className="font-serif text-lg sm:text-xl tracking-[0.12em] font-semibold text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
              LAXMAN KUMAR
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-xs uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] bg-primary text-primary-foreground rounded-sm hover:bg-gold-light transition-all duration-200"
            >
              Let's Connect
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl pt-24 px-6 pb-10 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`font-serif text-3xl tracking-wide transition-colors ${
                      active ? "text-primary" : "text-foreground hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-8 border-t border-border flex flex-col gap-4">
              <Link
                to="/contact"
                className="w-full text-center px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] bg-primary text-primary-foreground rounded-sm"
              >
                Let's Connect
              </Link>
              <a
                href={general?.whatsapp_url || VERIFIED_LINKS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center px-6 py-3 text-xs uppercase tracking-[0.18em] border border-border text-muted-foreground hover:text-foreground rounded-sm"
              >
                WhatsApp {general?.whatsapp_display || VERIFIED_LINKS.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      <footer className="bg-surface border-t border-border mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-4">
              <Link
                to="/"
                className="flex items-center gap-3 font-serif text-2xl tracking-[0.12em] font-semibold text-foreground"
              >
                <img
                  src={assets?.insight_room_logo_url || DEFAULT_INSIGHT_ROOM_LOGO_URL}
                  alt="The Insight Room Writes"
                  className="h-16 w-16 rounded-sm object-contain bg-black border border-primary/40"
                  loading="lazy"
                />
                <span>LAXMAN KUMAR</span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Author of <em className="text-foreground">21 Ke Baad Kya?</em>, youth-focused
                creator, and founder of The Insight Room Writes. One Thought Can Change a Thousand
                Lives.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={general?.instagram_url || VERIFIED_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-2.5 rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={general?.linkedin_url || VERIFIED_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={general?.youtube_url || VERIFIED_LINKS.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="p-2.5 rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={general?.facebook_url || VERIFIED_LINKS.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-2.5 rounded-sm border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-5">
                Navigation
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-foreground transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-5">
                Legal
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link to="/privacy-policy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-foreground transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="hover:text-foreground transition-colors">
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <Link to="/cookie-policy" className="hover:text-foreground transition-colors">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-5">
                Direct Contact
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a
                    href={`mailto:${general?.contact_email || VERIFIED_LINKS.email}`}
                    className="inline-flex items-center gap-2 hover:text-foreground transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    {general?.contact_email || VERIFIED_LINKS.email}
                  </a>
                </li>
                <li>
                  <a
                    href={general?.whatsapp_url || VERIFIED_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                    {general?.whatsapp_display || VERIFIED_LINKS.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="gold-divider my-10" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Laxman Kumar · laxmankumar.in · All rights reserved.</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <AnalyticsConsent />
      <a
        href={general?.whatsapp_url || VERIFIED_LINKS.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-card border border-primary/40 text-foreground shadow-xl shadow-background/80 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.14em]">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
