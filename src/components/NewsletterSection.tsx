import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { subscribeNewsletter } from "@/lib/submissions.functions";
import { Checkbox } from "@/components/ui/checkbox";

const subscribeSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  marketingConsent: z.boolean(),
});

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const subscribe = useServerFn(subscribeNewsletter);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = subscribeSchema.safeParse({ email, marketingConsent });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await subscribe({ data: { email: parsed.data.email, marketing_consent: parsed.data.marketingConsent } });
      if (!res.ok) { toast.error(res.error); return; }
      if (res.duplicate) { toast.info("This email is already subscribed to weekly thoughts."); setSubscribed(true); return; }
      setSubscribed(true);
      setEmail("");
      toast.success("You are subscribed to weekly thoughts.");
    } catch {
      toast.error("Could not complete subscription. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto rounded-sm border border-primary/25 bg-gradient-to-b from-card to-surface p-8 sm:p-14 text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-primary mb-4">Weekly Letter</p>
        <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-foreground">
          THOUGHTS THAT MOVE YOU FORWARD.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Receive weekly reflections, new articles, book updates, personal lessons, and exclusive
          announcements from Laxman Kumar and The Insight Room Writes.
        </p>

        {subscribed ? (
          <div className="mt-8 inline-flex items-center gap-2.5 px-5 py-3 rounded-sm border border-primary/40 bg-primary/10 text-sm text-foreground">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            You're subscribed. Look out for the next weekly letter.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-lg mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 px-4 py-3.5 rounded-sm bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-light transition-colors disabled:opacity-60"
              >
                {submitting ? "Joining..." : "Subscribe"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <label className="flex items-start gap-2.5 text-left text-xs text-muted-foreground cursor-pointer">
              <Checkbox
                checked={marketingConsent}
                onCheckedChange={(v) => setMarketingConsent(v === true)}
                className="mt-0.5"
              />
              <span>
                Optional: I also consent to receiving occasional book launch offers and event announcements.
                You can unsubscribe anytime.
              </span>
            </label>
          </form>
        )}
      </div>
    </section>
  );
}