import { useQuery } from "@tanstack/react-query";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
export const DEFAULT_PORTRAIT_URL = "/images/portrait.png";
export const DEFAULT_COVER_URL = "/images/cover.png";
export const DEFAULT_INSIGHT_ROOM_LOGO_URL = "/images/logo.png";

export const VERIFIED_LINKS = {
  website: "https://laxmankumar.in",
  email: "theinsightroomwrites@gmail.com",
  whatsappDisplay: "+91 78638 12189",
  whatsappUrl: "https://wa.me/917863812189",
  instagram: "https://www.instagram.com/laxmankumar.in/",
  linkedin: "https://www.linkedin.com/in/laxman-kumar-27a42741a/",
  facebook: "https://www.facebook.com/share/1ADtPGYAaV/",
  youtube: "https://www.youtube.com/@TheInsightRoomwrites",
  bookPaperback: "https://store.pothi.com/book/laxman-kumar-21-ke-baad-kya/",
  bookEbook: "https://store.pothi.com/book/ebook-laxman-kumar-21-ke-baad-kya/",
} as const;

export const BLOG_CATEGORIES = [
  "Motivational Thoughts & Quotes",
  "Youth, Career & Life Guidance",
  "Personal Experiences & Life Lessons",
  "Entrepreneurship, Books & Self-Growth",
] as const;

export const ENQUIRY_CATEGORIES = [
  "Speaking & College Invitations",
  "Brand Collaborations",
  "Podcast & Interviews",
  "Business & Professional Enquiries",
  "General Contact",
] as const;

export const COMMUNITY_AGE_GROUPS = ["18–20", "21–24", "25–27", "28–30"] as const;

export const COMMUNITY_INTERESTS = [
  "Career Clarity",
  "Financial Awareness",
  "Mindset Development",
  "Healthy Relationships",
  "Emotional Strength",
  "Personal Growth",
  "Life Guidance",
] as const;

export interface GeneralSettings {
  site_name: string;
  tagline: string;
  contact_email: string;
  whatsapp_display: string;
  whatsapp_url: string;
  instagram_url: string;
  linkedin_url: string;
  facebook_url: string;
  youtube_url: string;
  ga_measurement_id: string;
  show_testimonials: boolean;
}

export interface AssetSettings {
  hero_portrait_url: string;
  about_portrait_url: string;
  insight_room_logo_url: string;
  media_kit_pdf_url: string;
}

export interface HomepageSettings {
  hero_eyebrow: string;
  hero_title: string;
  hero_tagline: string;
  hero_intro: string;
  intro_heading: string;
  intro_body: string;
}

export const DEFAULT_GENERAL: GeneralSettings = {
  site_name: "Laxman Kumar",
  tagline: "One Thought Can Change a Thousand Lives.",
  contact_email: VERIFIED_LINKS.email,
  whatsapp_display: VERIFIED_LINKS.whatsappDisplay,
  whatsapp_url: VERIFIED_LINKS.whatsappUrl,
  instagram_url: VERIFIED_LINKS.instagram,
  linkedin_url: VERIFIED_LINKS.linkedin,
  facebook_url: VERIFIED_LINKS.facebook,
  youtube_url: VERIFIED_LINKS.youtube,
  ga_measurement_id: "",
  show_testimonials: false,
};

export const DEFAULT_ASSETS: AssetSettings = {
  hero_portrait_url: DEFAULT_PORTRAIT_URL,
  about_portrait_url: DEFAULT_PORTRAIT_URL,
  insight_room_logo_url: DEFAULT_INSIGHT_ROOM_LOGO_URL,
  media_kit_pdf_url: "",
};

export const DEFAULT_HOMEPAGE: HomepageSettings = {
  hero_eyebrow: "AUTHOR | YOUTH INFLUENCER | MOTIVATIONAL SPEAKER",
  hero_title: "LAXMAN KUMAR",
  hero_tagline: "One Thought Can Change a Thousand Lives.",
  hero_intro:
    "An author and youth-focused creator exploring the questions, challenges and possibilities that shape life after 21. Through books, ideas and initiatives, he aims to inspire young people to find direction and believe in their potential.",
  intro_heading: "MORE THAN A NAME. A PURPOSE.",
  intro_body:
    "Born in Velangari, a small village in Sirohi, Rajasthan, my journey has been shaped by curiosity, resilience, and the quiet conviction that where you start never has to limit where you go. Through writing, speaking, and The Insight Room Writes, I build spaces where young people can turn uncertainty into clarity.",
};

export function useSiteSettings() {
  return useQuery({
    queryKey: ["site_settings"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return { general: DEFAULT_GENERAL, assets: DEFAULT_ASSETS, homepage: DEFAULT_HOMEPAGE };
      const { data, error } = await supabase.from("site_settings").select("key, value");
      if (error) throw error;
      const map = new Map<string, Record<string, unknown>>();
      for (const row of data ?? []) {
        if (row.value && typeof row.value === "object" && !Array.isArray(row.value)) {
          map.set(row.key, row.value as Record<string, unknown>);
        }
      }
      const rawAssets = (map.get("assets") ?? {}) as Partial<AssetSettings>;
      const assets: AssetSettings = {
        hero_portrait_url: rawAssets.hero_portrait_url || DEFAULT_PORTRAIT_URL,
        about_portrait_url: rawAssets.about_portrait_url || DEFAULT_PORTRAIT_URL,
        insight_room_logo_url: rawAssets.insight_room_logo_url || DEFAULT_INSIGHT_ROOM_LOGO_URL,
        media_kit_pdf_url: rawAssets.media_kit_pdf_url || "",
      };
      return {
        general: { ...DEFAULT_GENERAL, ...(map.get("general") ?? {}) } as GeneralSettings,
        assets,
        homepage: { ...DEFAULT_HOMEPAGE, ...(map.get("homepage") ?? {}) } as HomepageSettings,
      };
    },
    staleTime: 60_000,
  });
}

export function useBooks() {
  return useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []).map((b) => ({ ...b, cover_url: b.cover_url || DEFAULT_COVER_URL }));
    },
    staleTime: 60_000,
  });
}

export function useSpeakingTopics() {
  return useQuery({
    queryKey: ["speaking_topics"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      const { data, error } = await supabase
        .from("speaking_topics")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 60_000,
  });
}

export function useAchievements() {
  return useQuery({
    queryKey: ["achievements"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      const { data, error } = await supabase
        .from("achievements")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 60_000,
  });
}

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 60_000,
  });
}

export function useFaqs(section?: string) {
  return useQuery({
    queryKey: ["faqs", section ?? "all"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      let query = supabase.from("faqs").select("*").order("sort_order", { ascending: true });
      if (section) query = query.eq("section", section);
      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 60_000,
  });
}

export function usePublishedArticles(limit?: number) {
  return useQuery({
    queryKey: ["articles", "published", limit ?? "all"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      let query = supabase
        .from("articles")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false, nullsFirst: false });
      if (limit) query = query.limit(limit);
      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 30_000,
  });
}

export function useCommunityResources() {
  return useQuery({
    queryKey: ["community_resources"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      const { data, error } = await supabase
        .from("community_resources")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 30_000,
  });
}

export function useSocialPosts() {
  return useQuery({
    queryKey: ["social_posts"],
    queryFn: async () => {
      if (!isSupabaseConfigured) return [];
      const { data, error } = await supabase
        .from("social_posts")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 60_000,
  });
}