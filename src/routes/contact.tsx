import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { PublicLayout } from "@/components/PublicLayout";
import { useServerFn } from "@tanstack/react-start";
import { submitEnquiry } from "@/lib/submissions.functions";
import { ENQUIRY_CATEGORIES, VERIFIED_LINKS, useSiteSettings } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Laxman Kumar" },
      {
        name: "description",
        content:
          "Connect with Laxman Kumar for speaking and college invitations, brand collaborations, podcasts, interviews, or general enquiries.",
      },
      { property: "og:title", content: "Contact — Laxman Kumar" },
      {
        property: "og:description",
        content:
          "Reach out for speaking invitations, collaborations, podcasts, or general enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  organization: z.string().trim().max(150).optional(),
  purpose: z.string().min(1, "Please select a purpose."),
  message: z.string().trim().min(10, "Please write a brief message (at least 10 characters).").max(2500),
});

function ContactPage() {
  const { data: settings } = useSiteSettings();
  const general = settings?.general;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [purpose, setPurpose] = useState<string>(ENQUIRY_CATEGORIES[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitEnquiry);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const parsed = contactSchema.safeParse({
      name,
      email,
      organization: organization || undefined,
      purpose,
      message,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await send({ data: { ...parsed.data, purpose: purpose as (typeof ENQUIRY_CATEGORIES)[number] } });
      if (!res.ok) { toast.error(res.error); return; }
      setSent(true);
      toast.success("Your message has been received. We will respond soon.");
    } catch {
      toast.error("Could not send enquiry. Please try again or email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <section className="pt-32 pb-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-primary">Get in Touch</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-medium text-foreground">
              Let's Connect
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every meaningful connection starts with a conversation. Reach out for college
              speaking invitations, brand collaborations, podcasts, or general enquiries.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${general?.contact_email || VERIFIED_LINKS.email}`}
                className="editorial-card rounded-sm p-5 flex items-center gap-4"
              >
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</p>
                  <p className="text-sm text-foreground break-all">
                    {general?.contact_email || VERIFIED_LINKS.email}
                  </p>
                </div>
              </a>
              <a
                href={general?.whatsapp_url || VERIFIED_LINKS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-card rounded-sm p-5 flex items-center gap-4"
              >
                <MessageCircle className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    WhatsApp
                  </p>
                  <p className="text-sm text-foreground">
                    {general?.whatsapp_display || VERIFIED_LINKS.whatsappDisplay}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-sm border border-primary/25 bg-card p-7 sm:p-10">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
                <h2 className="font-serif text-3xl text-foreground">Enquiry Received</h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Thank you for reaching out. Your message has been logged and Laxman Kumar's team
                  will get back to you shortly.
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
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Email *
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
                      Organization / College
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Purpose *
                    </label>
                    <select
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                    >
                      {ENQUIRY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your invitation, collaboration, or question..."
                    className="w-full px-4 py-3 rounded-sm bg-background border border-input text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}