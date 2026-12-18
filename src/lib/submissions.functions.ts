import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { commentSchema, communitySchema, enquirySchema, newsletterSchema, type SubmitResult } from "./forms";
import { admin, allow, FAILED, TOO_MANY } from "./submissions.server";
import { emailShell, escapeHtml, sendTransactionalEmail } from "./email.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website) return { ok: true };
    if (!(await allow("enquiry", 5, 3600))) return TOO_MANY;
    const db = await admin();
    const { error } = await db.from("enquiries").insert({
      name: data.name, email: data.email, organization: data.organization || null,
      purpose: data.purpose, message: data.message, status: "New",
    });
    if (error) { console.error(error.message); return FAILED; }
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "theinsightroomwrites@gmail.com";
    await sendTransactionalEmail({
      to: adminEmail,
      subject: `New website enquiry: ${data.purpose}`,
      replyTo: data.email,
      text: `New enquiry\nName: ${data.name}\nEmail: ${data.email}\nOrganization: ${data.organization || "Not provided"}\nPurpose: ${data.purpose}\n\n${data.message}`,
      html: emailShell("New website enquiry", `<p><strong>Name:</strong> ${escapeHtml(data.name)}</p><p><strong>Email:</strong> ${escapeHtml(data.email)}</p><p><strong>Organization:</strong> ${escapeHtml(data.organization || "Not provided")}</p><p><strong>Purpose:</strong> ${escapeHtml(data.purpose)}</p><p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>`),
    }).catch((err) => console.error("Enquiry notification failed", err));
    return { ok: true };
  });

export const registerCommunity = createServerFn({ method: "POST" })
  .inputValidator((d) => communitySchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website) return { ok: true };
    if (!(await allow("community", 5, 3600))) return TOO_MANY;
    const db = await admin();
    const { error } = await db.from("community_members").insert({
      full_name: data.full_name, email: data.email, age_group: data.age_group, city: data.city,
      area_of_interest: data.area_of_interest, whatsapp_number: data.whatsapp_number || null,
      privacy_accepted: true, terms_accepted: true, newsletter_consent: data.newsletter_consent,
      membership_tier: "free", status: "approved",
    });
    if (error?.code === "23505") return { ok: true, duplicate: true };
    if (error) { console.error(error.message); return FAILED; }
    if (data.newsletter_consent) {
      await db.from("newsletter_subscribers").upsert(
        { email: data.email, marketing_consent: false, status: "subscribed" },
        { onConflict: "email", ignoreDuplicates: true },
      );
    }
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "theinsightroomwrites@gmail.com";
    await Promise.allSettled([
      sendTransactionalEmail({
        to: data.email,
        subject: "Welcome to The Insight Room Youth Community",
        text: `Hello ${data.full_name},\n\nYour free membership is approved. Welcome to The Insight Room Youth Community.\n\nExplore ideas around career clarity, financial awareness, mindset and personal growth.\n\nLaxman Kumar`,
        html: emailShell("Welcome to the community", `<p>Hello ${escapeHtml(data.full_name)},</p><p>Your free membership is approved. Welcome to The Insight Room Youth Community.</p><p>Explore ideas around career clarity, financial awareness, mindset and personal growth.</p>`),
      }),
      sendTransactionalEmail({
        to: adminEmail,
        subject: "New Youth Community registration",
        text: `New community member\nName: ${data.full_name}\nEmail: ${data.email}\nCity: ${data.city}\nAge group: ${data.age_group}\nInterest: ${data.area_of_interest}`,
        html: emailShell("New community registration", `<p><strong>Name:</strong> ${escapeHtml(data.full_name)}</p><p><strong>Email:</strong> ${escapeHtml(data.email)}</p><p><strong>City:</strong> ${escapeHtml(data.city)}</p><p><strong>Age group:</strong> ${escapeHtml(data.age_group)}</p><p><strong>Interest:</strong> ${escapeHtml(data.area_of_interest)}</p>`),
      }),
    ]).catch((err) => console.error("Community email workflow failed", err));
    return { ok: true };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d) => newsletterSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website) return { ok: true };
    if (!(await allow("newsletter", 5, 3600))) return TOO_MANY;
    const db = await admin();
    const { data: existing } = await db.from("newsletter_subscribers").select("id, status").eq("email", data.email).maybeSingle();
    if (existing?.status === "subscribed") return { ok: true, duplicate: true };
    const { error } = existing
      ? await db.from("newsletter_subscribers").update({ status: "subscribed", marketing_consent: data.marketing_consent }).eq("id", existing.id)
      : await db.from("newsletter_subscribers").insert({ email: data.email, marketing_consent: data.marketing_consent, status: "subscribed" });
    if (error) { console.error(error.message); return FAILED; }
    const { data: subscriber } = await db.from("newsletter_subscribers").select("unsubscribe_token").eq("email", data.email).maybeSingle();
    const siteUrl = (process.env.PUBLIC_SITE_URL || "https://laxmankumar.in").replace(/\/$/, "");
    const unsubscribeUrl = subscriber?.unsubscribe_token ? `${siteUrl}/unsubscribe?token=${subscriber.unsubscribe_token}` : `${siteUrl}/unsubscribe`;
    await sendTransactionalEmail({
      to: data.email,
      subject: "Welcome to the weekly letter",
      text: `Thank you for subscribing to thoughts from Laxman Kumar and The Insight Room Writes.\n\nYou will receive new articles, reflections and book updates.\n\nUnsubscribe: ${unsubscribeUrl}`,
      html: emailShell("You're on the list", `<p>Thank you for subscribing to thoughts from Laxman Kumar and The Insight Room Writes.</p><p>You will receive new articles, reflections and book updates.</p><p><a style="color:#c6a15b" href="${unsubscribeUrl}">Unsubscribe</a></p>`),
    }).catch((err) => console.error("Newsletter welcome email failed", err));
    return { ok: true };
  });

export const unsubscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token: z.string().uuid() }).parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (!(await allow("unsubscribe", 20, 3600))) return TOO_MANY;
    const db = await admin();
    const { data: rows, error } = await db.from("newsletter_subscribers").update({ status: "unsubscribed" }).eq("unsubscribe_token", data.token).select("id");
    if (error) return FAILED;
    if (!rows?.length) return { ok: false, error: "This unsubscribe link is invalid or has expired." };
    return { ok: true };
  });

export const submitComment = createServerFn({ method: "POST" })
  .inputValidator((d) => commentSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website) return { ok: true };
    if (!(await allow("comment", 5, 3600))) return TOO_MANY;
    const db = await admin();
    const { data: article } = await db.from("articles").select("id").eq("id", data.article_id).eq("status", "published").maybeSingle();
    if (!article) return { ok: false, error: "This article is not accepting comments." };
    const { error } = await db.from("article_comments").insert({
      article_id: data.article_id, author_name: data.author_name, author_email: data.author_email,
      content: data.content, status: "pending",
    });
    if (error) { console.error(error.message); return FAILED; }
    return { ok: true };
  });

export const checkAdminLogin = createServerFn({ method: "POST" })
  .handler(async () => ({ allowed: await allow("admin-login", 8, 900) }));