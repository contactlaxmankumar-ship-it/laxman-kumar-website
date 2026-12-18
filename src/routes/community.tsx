import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Download, ExternalLink, Sparkles, ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { useServerFn } from "@tanstack/react-start";
import { registerCommunity } from "@/lib/submissions.functions";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  COMMUNITY_AGE_GROUPS,
  COMMUNITY_INTERESTS,
  useCommunityResources,
  useFaqs,
} from "@/lib/site-data";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "The Insight Room Youth Community — Laxman Kumar" },
      {
        name: "description",
        content:
          "Join The Insight Room Youth Community (ages 18–30) for free career clarity, mindset, financial awareness, and personal growth resources.",
      },
      { property: "og:title", content: "The Insight Room Youth Community" },
      {
        property: "og:description",
        content:
          "A youth-focused initiative under The Insight Room Writes for young people aged 18–30. Free registration and free resources.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommunityPage,
});

const registrationSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  age_group: z.string().min(1, "Please select your age group."),
  city: z.string().trim().min(2, "Please enter your city.").max(100),
  area_of_interest: z.string().min(1, "Please select an area of interest."),
  whatsapp_number: z.string().trim().max(25).optional(),
  privacy_accepted: z.literal(true, { message: "Please accept the Privacy Policy." }),
  terms_accepted: z.literal(true, { message: "Please accept the Terms & Conditions." }),
  newsletter_consent: z.boolean(),
});

function CommunityPage() {
  const { data: resources } = useCommunityResources();
  const { data: faqs } = useFaqs("community");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [ageGroup, setAgeGroup] = useState<string>(COMMUNITY_AGE_GROUPS[1]);
  const [city, setCity] = useState("");
  const [interest, setInterest] = useState<string>(COMMUNITY_INTERESTS[0]);
  const [whatsapp, setWhatsapp] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);
  const register = useServerFn(registerCommunity);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const parsed = registrationSchema.safeParse({
      full_name: fullName,
      email,
      age_group: ageGroup,
      city,
      area_of_interest: interest,
      whatsapp_number: whatsapp || undefined,
      privacy_accepted: privacyAccepted,
      terms_accepted: termsAccepted,
      newsletter_consent: newsletterConsent,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please complete all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await register({ data: { ...parsed.data, age_group: ageGroup as (typeof COMMUNITY_AGE_GROUPS)[number], area_of_interest: interest as (typeof COMMUNITY_INTERESTS)[number], privacy_accepted: true, terms_accepted: true, ...(parsed.data.whatsapp_number ? { whatsapp_number: parsed.data.whatsapp_number } : {}) } });
      if (!res.ok) { toast.error(res.error); return; }
      if (res.duplicate) { toast.info("This email is already registered in The Insight Room Youth Community."); return; }
      setRegistered(true);
      toast.success("Welcome to The Insight Room Youth Community! Your membership is approved.");
    } catch {
      toast.error("Could not complete registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <section className="pt-32 pb-16 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto space-y-5">
          <p className="text-xs uppercase tracking-[0.26em] text-primary">
            A Youth-Focused Initiative Under The Insight Room Writes · Ages 18–30
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-foreground">
            THE INSIGHT ROOM YOUTH COMMUNITY
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A free, structured growth community built for young people navigating career clarity,
            financial awareness, mindset, emotional strength, and life after 21.
          </p>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Vision, Mission, Benefits */}
      <section className="py-20 px-5 sm:px-8 bg-surface/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="editorial-card rounded-sm p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Vision</p>
            <h2 className="font-serif text-2xl text-foreground">Clarity Over Noise</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To build a generation of grounded, self-aware young adults who make deliberate choices
              about their careers, finances, and character.
            </p>
          </div>
          <div className="editorial-card rounded-sm p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Mission</p>
            <h2 className="font-serif text-2xl text-foreground">Practical Guidance</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Provide free, actionable workbooks, reading guides, reflection challenges, and honest
              articles that bridge the gap between ambition and execution.
            </p>
          </div>
          <div className="editorial-card rounded-sm p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Phase 1 Membership</p>
            <h2 className="font-serif text-2xl text-foreground">100% Free Access</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Registration is completely free, instant approval, and all Phase 1 resources are open
              to members with zero payment required.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Form + Focus Areas */}
      <section id="register" className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Join Free</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
              Become a Member Today
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your details are kept strictly private and are never displayed publicly. Only
              authorised administrators can access member records.
            </p>
            <div className="space-y-3 pt-2">
              {COMMUNITY_INTERESTS.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="rounded-sm border border-border bg-card p-4 flex items-center gap-3 text-xs text-muted-foreground">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
              <span>Private registration · Instant approval · No spam</span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-sm border border-primary/25 bg-card p-7 sm:p-10">
            {registered ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
                <h3 className="font-serif text-3xl text-foreground">
                  Welcome to The Insight Room Youth Community!
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Your membership has been automatically approved. Explore the free resources
                  library below and watch your inbox for community updates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Age Group (18–30) *
                    </label>
                    <select
                      value={ageGroup}
                      onChange={(e) => setAgeGroup(e.target.value)}
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    >
                      {COMMUNITY_AGE_GROUPS.map((g) => (
                        <option key={g} value={g}>
                          {g} years
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Ahmedabad, Jaipur, Mumbai"
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Area of Interest *
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    >
                      {COMMUNITY_INTERESTS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-border">
                  <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
                    <Checkbox
                      checked={privacyAccepted}
                      onCheckedChange={(v) => setPrivacyAccepted(v === true)}
                      className="mt-0.5"
                    />
                    <span>
                      I accept the{" "}
                      <Link to="/privacy-policy" className="text-primary underline">
                        Privacy Policy
                      </Link>
                      . *
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
                    <Checkbox
                      checked={termsAccepted}
                      onCheckedChange={(v) => setTermsAccepted(v === true)}
                      className="mt-0.5"
                    />
                    <span>
                      I accept the{" "}
                      <Link to="/terms" className="text-primary underline">
                        Terms &amp; Conditions
                      </Link>
                      . *
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
                    <Checkbox
                      checked={newsletterConsent}
                      onCheckedChange={(v) => setNewsletterConsent(v === true)}
                      className="mt-0.5"
                    />
                    <span>
                      Optional: Subscribe me to Laxman Kumar's weekly newsletter with thoughts, new
                      articles, and book updates.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors disabled:opacity-60"
                >
                  {submitting ? "Registering..." : "Complete Free Registration"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Resources Library */}
      <section className="py-20 px-5 sm:px-8 bg-surface/50 border-y border-border">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Free Library</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
              Community Resources
            </h2>
            <p className="text-sm text-muted-foreground">
              Free PDFs, workbooks, career guidance notes, and personal growth exercises managed
              through the community library.
            </p>
          </div>

          {resources && resources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {resources.map((r) => (
                <div key={r.id} className="editorial-card rounded-sm p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-primary">
                      {r.category} · Free
                    </span>
                    <h3 className="font-serif text-2xl text-foreground">{r.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>
                  </div>
                  {(r.file_url || r.external_url) && (
                    <a
                      href={r.file_url || r.external_url || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary hover:text-gold-light pt-2"
                    >
                      {r.file_url ? (
                        <>
                          Download Resource <Download className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Open Resource <ExternalLink className="w-3.5 h-3.5" />
                        </>
                      )}
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-border bg-card p-10 text-center space-y-2">
              <p className="font-serif text-2xl text-foreground">Resources library is ready.</p>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                PDFs, workbooks, and guides uploaded from Admin → Resources will appear here
                immediately for members.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Community FAQs */}
      {faqs && faqs.length > 0 && (
        <section className="py-20 px-5 sm:px-8">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="font-serif text-4xl text-center text-foreground">Community FAQs</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-sm border border-border bg-card px-6"
                >
                  <AccordionTrigger className="font-serif text-xl text-left text-foreground hover:text-primary hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}
    </PublicLayout>
  );
}