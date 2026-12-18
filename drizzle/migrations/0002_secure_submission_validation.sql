CREATE TABLE public.request_limits (key text PRIMARY KEY, window_start timestamptz NOT NULL DEFAULT now(), attempts integer NOT NULL DEFAULT 0);
GRANT ALL ON public.request_limits TO service_role;
ALTER TABLE public.request_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.take_request_slot(slot_key text, max_attempts integer, window_seconds integer) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
 INSERT INTO public.request_limits(key, window_start, attempts) VALUES (slot_key, now(), 1)
 ON CONFLICT(key) DO UPDATE SET attempts = CASE WHEN request_limits.window_start < now() - make_interval(secs => window_seconds) THEN 1 ELSE request_limits.attempts + 1 END,
 window_start = CASE WHEN request_limits.window_start < now() - make_interval(secs => window_seconds) THEN now() ELSE request_limits.window_start END
 RETURNING attempts INTO n;
 RETURN n <= max_attempts;
END $$;
REVOKE ALL ON FUNCTION public.take_request_slot(text, integer, integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.take_request_slot(text, integer, integer) TO service_role;
REVOKE INSERT ON public.enquiries, public.community_members, public.newsletter_subscribers, public.article_comments FROM anon, authenticated;
REVOKE SELECT ON public.article_comments FROM anon, authenticated;
GRANT SELECT (id, article_id, author_name, content, status, created_at) ON public.article_comments TO anon, authenticated;
ALTER TABLE public.community_members ADD CONSTRAINT community_age_group CHECK (age_group IN ('18–20','21–24','25–27','28–30'));
ALTER TABLE public.community_members ADD CONSTRAINT community_interest CHECK (area_of_interest IN ('Career Clarity','Financial Awareness','Mindset Development','Healthy Relationships','Emotional Strength','Personal Growth','Life Guidance'));
ALTER TABLE public.community_members ADD CONSTRAINT community_consent CHECK (privacy_accepted AND terms_accepted);
ALTER TABLE public.community_members ADD CONSTRAINT community_valid_lengths CHECK (length(full_name) BETWEEN 2 AND 120 AND length(city) BETWEEN 2 AND 100 AND length(email) <= 255);
ALTER TABLE public.enquiries ADD CONSTRAINT enquiry_valid_lengths CHECK (length(name) BETWEEN 2 AND 120 AND length(message) BETWEEN 10 AND 2500 AND length(email) <= 255);
ALTER TABLE public.enquiries ADD CONSTRAINT enquiry_status CHECK (status IN ('New','In Progress','Replied','Closed'));
ALTER TABLE public.articles ADD CONSTRAINT article_status CHECK (status IN ('draft','published'));
ALTER TABLE public.article_comments ADD CONSTRAINT comment_status CHECK (status IN ('pending','approved','rejected'));
ALTER TABLE public.article_comments ADD CONSTRAINT comment_length CHECK (length(content) BETWEEN 5 AND 1500 AND length(author_name) BETWEEN 2 AND 100);
ALTER TABLE public.newsletter_subscribers ADD CONSTRAINT newsletter_status CHECK (status IN ('subscribed','unsubscribed'));
