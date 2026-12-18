import { describe, expect, it } from "vitest";
import { communitySchema, enquirySchema } from "@/lib/forms";

const member = { full_name: "Asha Patel", email: "asha@example.com", age_group: "21–24", city: "Jaipur", area_of_interest: "Career Clarity", privacy_accepted: true, terms_accepted: true, newsletter_consent: false };

describe("community registration rules", () => {
  it("accepts a valid 18–30 registration", () => expect(communitySchema.safeParse(member).success).toBe(true));
  it("rejects ages outside 18–30", () => expect(communitySchema.safeParse({ ...member, age_group: "31–35" }).success).toBe(false));
  it("requires privacy policy acceptance", () => expect(communitySchema.safeParse({ ...member, privacy_accepted: false }).success).toBe(false));
  it("requires terms acceptance", () => expect(communitySchema.safeParse({ ...member, terms_accepted: false }).success).toBe(false));
  it("keeps newsletter consent optional and separate", () => expect(communitySchema.parse(member).newsletter_consent).toBe(false));
});

describe("enquiry rules", () => {
  it("only accepts the listed enquiry categories", () => {
    const base = { name: "Ravi", email: "r@example.com", purpose: "Brand Collaborations", message: "We would love to collaborate." };
    expect(enquirySchema.safeParse(base).success).toBe(true);
    expect(enquirySchema.safeParse({ ...base, purpose: "Other" }).success).toBe(false);
  });
});
