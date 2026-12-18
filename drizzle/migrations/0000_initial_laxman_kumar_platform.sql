-- 1. Role Enum & User Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;

CREATE POLICY "Users can read their own roles"
ON public.user_roles FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 2. Site Settings
CREATE TABLE public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read site settings"
ON public.site_settings FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert site settings"
ON public.site_settings FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update site settings"
ON public.site_settings FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete site settings"
ON public.site_settings FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 3. Books
CREATE TABLE public.books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  author TEXT NOT NULL DEFAULT 'Laxman Kumar',
  short_intro TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  cover_url TEXT,
  paperback_url TEXT,
  ebook_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.books TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.books TO authenticated;
GRANT ALL ON public.books TO service_role;

ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read books"
ON public.books FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert books"
ON public.books FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update books"
ON public.books FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete books"
ON public.books FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 4. Projects
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Initiative',
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Active',
  image_url TEXT,
  external_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read projects"
ON public.projects FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert projects"
ON public.projects FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update projects"
ON public.projects FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete projects"
ON public.projects FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 5. Speaking Topics
CREATE TABLE public.speaking_topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.speaking_topics TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.speaking_topics TO authenticated;
GRANT ALL ON public.speaking_topics TO service_role;

ALTER TABLE public.speaking_topics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read speaking topics"
ON public.speaking_topics FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert speaking topics"
ON public.speaking_topics FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update speaking topics"
ON public.speaking_topics FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete speaking topics"
ON public.speaking_topics FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 6. Achievements
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  year_label TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.achievements TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.achievements TO authenticated;
GRANT ALL ON public.achievements TO service_role;

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read achievements"
ON public.achievements FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert achievements"
ON public.achievements FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update achievements"
ON public.achievements FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete achievements"
ON public.achievements FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 7. Articles (My Thoughts Blog)
CREATE TABLE public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  cover_image_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  featured BOOLEAN NOT NULL DEFAULT false,
  reading_time_minutes INT NOT NULL DEFAULT 3,
  views_count INT NOT NULL DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX articles_status_published_idx ON public.articles (status, published_at DESC);

GRANT SELECT ON public.articles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.articles TO authenticated;
GRANT ALL ON public.articles TO service_role;

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published articles"
ON public.articles FOR SELECT TO anon
USING (status = 'published');

CREATE POLICY "Authenticated can read published or admin all articles"
ON public.articles FOR SELECT TO authenticated
USING (status = 'published' OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can insert articles"
ON public.articles FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update articles"
ON public.articles FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete articles"
ON public.articles FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 8. Article Comments (Moderated)
CREATE TABLE public.article_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID REFERENCES public.articles(id) ON DELETE CASCADE NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX article_comments_article_status_idx ON public.article_comments (article_id, status, created_at DESC);

GRANT SELECT, INSERT ON public.article_comments TO anon, authenticated;
GRANT UPDATE, DELETE ON public.article_comments TO authenticated;
GRANT ALL ON public.article_comments TO service_role;

ALTER TABLE public.article_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read approved comments"
ON public.article_comments FOR SELECT TO anon
USING (status = 'approved');

CREATE POLICY "Authenticated can read approved or admin all comments"
ON public.article_comments FOR SELECT TO authenticated
USING (status = 'approved' OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Visitors can submit pending comments"
ON public.article_comments FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending');

CREATE POLICY "Admins can update comments"
ON public.article_comments FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete comments"
ON public.article_comments FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 9. Community Members (Private — NEVER public readable)
CREATE TABLE public.community_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  age_group TEXT NOT NULL,
  city TEXT NOT NULL,
  area_of_interest TEXT NOT NULL,
  whatsapp_number TEXT,
  privacy_accepted BOOLEAN NOT NULL DEFAULT false,
  terms_accepted BOOLEAN NOT NULL DEFAULT false,
  newsletter_consent BOOLEAN NOT NULL DEFAULT false,
  membership_tier TEXT NOT NULL DEFAULT 'free',
  status TEXT NOT NULL DEFAULT 'approved',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX community_members_created_idx ON public.community_members (created_at DESC);

GRANT INSERT ON public.community_members TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.community_members TO authenticated;
GRANT ALL ON public.community_members TO service_role;

ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can register for community"
ON public.community_members FOR INSERT TO anon, authenticated
WITH CHECK (privacy_accepted = true AND terms_accepted = true AND membership_tier = 'free' AND status = 'approved');

CREATE POLICY "Admins can read community members"
ON public.community_members FOR SELECT TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update community members"
ON public.community_members FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete community members"
ON public.community_members FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 10. Community Resources
CREATE TABLE public.community_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Guides & Workbooks',
  file_url TEXT,
  external_url TEXT,
  tier TEXT NOT NULL DEFAULT 'free',
  published BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.community_resources TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.community_resources TO authenticated;
GRANT ALL ON public.community_resources TO service_role;

ALTER TABLE public.community_resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published resources"
ON public.community_resources FOR SELECT TO anon
USING (published = true);

CREATE POLICY "Authenticated can read published or admin all resources"
ON public.community_resources FOR SELECT TO authenticated
USING (published = true OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can insert resources"
ON public.community_resources FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update resources"
ON public.community_resources FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete resources"
ON public.community_resources FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 11. Newsletter Subscribers
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  marketing_consent BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'subscribed',
  unsubscribe_token UUID NOT NULL DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.newsletter_subscribers TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.newsletter_subscribers TO authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can subscribe to newsletter"
ON public.newsletter_subscribers FOR INSERT TO anon, authenticated
WITH CHECK (status = 'subscribed');

CREATE POLICY "Admins can read newsletter subscribers"
ON public.newsletter_subscribers FOR SELECT TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update newsletter subscribers"
ON public.newsletter_subscribers FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete newsletter subscribers"
ON public.newsletter_subscribers FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 12. Contact Enquiries
CREATE TABLE public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  organization TEXT,
  purpose TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New',
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX enquiries_created_idx ON public.enquiries (created_at DESC);

GRANT INSERT ON public.enquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;
GRANT ALL ON public.enquiries TO service_role;

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit enquiries"
ON public.enquiries FOR INSERT TO anon, authenticated
WITH CHECK (status = 'New');

CREATE POLICY "Admins can read enquiries"
ON public.enquiries FOR SELECT TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update enquiries"
ON public.enquiries FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete enquiries"
ON public.enquiries FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 13. FAQs
CREATE TABLE public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'general',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.faqs TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.faqs TO authenticated;
GRANT ALL ON public.faqs TO service_role;

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read faqs"
ON public.faqs FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert faqs"
ON public.faqs FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update faqs"
ON public.faqs FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete faqs"
ON public.faqs FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 14. Social Posts (Curated / Manual Fallback)
CREATE TABLE public.social_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  title TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT,
  post_url TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.social_posts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.social_posts TO authenticated;
GRANT ALL ON public.social_posts TO service_role;

ALTER TABLE public.social_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read social posts"
ON public.social_posts FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert social posts"
ON public.social_posts FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update social posts"
ON public.social_posts FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete social posts"
ON public.social_posts FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- 15. Testimonials (Hidden at launch, 0 fake rows)
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published testimonials"
ON public.testimonials FOR SELECT TO anon
USING (is_published = true);

CREATE POLICY "Authenticated can read published or admin all testimonials"
ON public.testimonials FOR SELECT TO authenticated
USING (is_published = true OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can insert testimonials"
ON public.testimonials FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can update testimonials"
ON public.testimonials FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE POLICY "Admins can delete testimonials"
ON public.testimonials FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

-- Seed verified initial data
INSERT INTO public.site_settings (key, value) VALUES
('general', '{
  "site_name": "Laxman Kumar",
  "tagline": "One Thought Can Change a Thousand Lives.",
  "contact_email": "theinsightroomwrites@gmail.com",
  "whatsapp_display": "+91 78638 12189",
  "whatsapp_url": "https://wa.me/917863812189",
  "instagram_url": "https://www.instagram.com/laxmankumar.in/",
  "linkedin_url": "https://www.linkedin.com/in/laxman-kumar-27a42741a/",
  "facebook_url": "https://www.facebook.com/share/1ADtPGYAaV/",
  "youtube_url": "https://www.youtube.com/@TheInsightRoomwrites",
  "ga_measurement_id": "",
  "show_testimonials": false
}'::jsonb),
('assets', '{
  "hero_portrait_url": "",
  "about_portrait_url": "",
  "insight_room_logo_url": "",
  "media_kit_pdf_url": ""
}'::jsonb),
('homepage', '{
  "hero_eyebrow": "AUTHOR | YOUTH INFLUENCER | MOTIVATIONAL SPEAKER",
  "hero_title": "LAXMAN KUMAR",
  "hero_tagline": "One Thought Can Change a Thousand Lives.",
  "hero_intro": "An author and youth-focused creator exploring the questions, challenges and possibilities that shape life after 21. Through books, ideas and initiatives, he aims to inspire young people to find direction and believe in their potential.",
  "intro_heading": "MORE THAN A NAME. A PURPOSE.",
  "intro_body": "Born in Velangari, a small village in Sirohi, Rajasthan, my journey has been shaped by curiosity, resilience, and the quiet conviction that where you start never has to limit where you go. Through writing, speaking, and The Insight Room Writes, I build spaces where young people can turn uncertainty into clarity."
}'::jsonb);

INSERT INTO public.books (title, subtitle, author, short_intro, description, paperback_url, ebook_url, is_featured, sort_order) VALUES
(
  '21 Ke Baad Kya?',
  'Navigating the Questions, Challenges & Possibilities of Life After 21',
  'Laxman Kumar',
  'A candid, practical companion for young adults standing at the crossroads of career, identity, and purpose.',
  'Written from lived experience after moving from a small village in Rajasthan to Ahmedabad and facing the real-world uncertainties of graduation, interviews, and self-doubt, 21 Ke Baad Kya? speaks directly to every young person wondering what comes next. It explores career clarity, overcoming rejection, building self-belief, and choosing a path that feels genuinely yours.',
  'https://store.pothi.com/book/laxman-kumar-21-ke-baad-kya/',
  'https://store.pothi.com/book/ebook-laxman-kumar-21-ke-baad-kya/',
  true,
  1
);

INSERT INTO public.speaking_topics (title, description, sort_order) VALUES
('Career Clarity & Finding Direction', 'Helping students and young graduates move beyond confusion and external pressure to identify meaningful career paths.', 1),
('Self-Confidence & Personal Growth', 'Practical frameworks for building quiet, durable confidence from the ground up — regardless of background.', 2),
('Life After 21', 'An honest conversation about the transition from college to adulthood, inspired by the themes of 21 Ke Baad Kya?.', 3),
('Mindset & Overcoming Rejection', 'Turning setbacks, interview rejections, and moments of doubt into fuel for long-term resilience.', 4),
('Youth Empowerment & Taking Action', 'Bridging the gap between ambition and execution so young people stop waiting for permission and start building.', 5),
('Entrepreneurship & Building Your Own Path', 'Exploring independent thinking, personal initiatives, and creating value outside conventional moulds.', 6);

INSERT INTO public.achievements (title, subtitle, year_label, sort_order) VALUES
('Completed Integrated MBA in Finance', 'Indus University, Ahmedabad', 'June 2026', 1),
('Published Author — 21 Ke Baad Kya?', 'Available in Paperback & Ebook on Pothi', 'Published', 2),
('Founder — The Insight Room Writes', 'Personal initiative, independent publishing brand & youth content platform', 'Founder', 3),
('Built a Youth-Focused Content Platform', 'Reaching young minds across Instagram, YouTube, and LinkedIn', 'Ongoing', 4);

INSERT INTO public.faqs (question, answer, section, sort_order) VALUES
('How can a college invite Laxman Kumar for a session?', 'Colleges, universities, and student organisations can send an invitation through the Contact page by selecting "Speaking & College Invitations", or email theinsightroomwrites@gmail.com with event dates, audience details, and preferred topic.', 'general', 1),
('What is 21 Ke Baad Kya? about?', '21 Ke Baad Kya? is a book written for young people navigating the questions, career uncertainties, rejections, and self-doubt that often surface after turning 21. It is available in both Paperback and Ebook formats via Pothi.', 'general', 2),
('How can brands collaborate?', 'Brands aligned with youth development, education, books, and personal growth can reach out via the Contact page under "Brand Collaborations" or write directly to theinsightroomwrites@gmail.com.', 'general', 3),
('How can someone connect with The Insight Room Writes?', 'You can follow The Insight Room Writes on YouTube, connect on Instagram and LinkedIn, subscribe to the weekly newsletter, or join The Insight Room Youth Community directly on this website.', 'general', 4),
('Who can join The Insight Room Youth Community?', 'The community is designed for young people aged 18–30 who are looking for career clarity, mindset growth, financial awareness, emotional strength, and practical life guidance.', 'community', 5),
('Is community registration free?', 'Yes. In Phase 1, registration for The Insight Room Youth Community is completely free and all available guides, workbooks, and resources are free to access.', 'community', 6),
('What resources are available to members?', 'Members gain access to curated PDFs, career guidance workbooks, personal growth exercises, self-reflection challenges, and exclusive articles managed through the community library.', 'community', 7);
