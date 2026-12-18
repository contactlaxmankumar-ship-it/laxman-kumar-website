import { z } from "zod";
import { COMMUNITY_AGE_GROUPS, COMMUNITY_INTERESTS, ENQUIRY_CATEGORIES } from "./site-data";

const email = z.string().trim().toLowerCase().email("Please enter a valid email address.").max(255);

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email,
  organization: z.string().trim().max(150).optional(),
  purpose: z.enum(ENQUIRY_CATEGORIES),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(2500),
  website: z.string().max(0).optional(),
});

export const communitySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email,
  age_group: z.enum(COMMUNITY_AGE_GROUPS),
  city: z.string().trim().min(2, "Please enter your city.").max(100),
  area_of_interest: z.enum(COMMUNITY_INTERESTS),
  whatsapp_number: z.string().trim().regex(/^\+?[0-9 ]{8,18}$/, "Please enter a valid WhatsApp number.").optional(),
  privacy_accepted: z.literal(true, { message: "Please accept the Privacy Policy." }),
  terms_accepted: z.literal(true, { message: "Please accept the Terms & Conditions." }),
  newsletter_consent: z.boolean(),
  website: z.string().max(0).optional(),
});

export const newsletterSchema = z.object({
  email,
  marketing_consent: z.boolean(),
  website: z.string().max(0).optional(),
});

export const commentSchema = z.object({
  article_id: z.string().uuid(),
  author_name: z.string().trim().min(2, "Please enter your name.").max(100),
  author_email: email,
  content: z.string().trim().min(5, "Comment is too short.").max(1500),
  website: z.string().max(0).optional(),
});

export type SubmitResult = { ok: true; duplicate?: boolean } | { ok: false; error: string };