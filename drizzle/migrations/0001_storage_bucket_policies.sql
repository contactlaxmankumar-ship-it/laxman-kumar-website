CREATE POLICY "Public can read media, resources, media-kit objects"
ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id IN ('media', 'resources', 'media-kit'));

CREATE POLICY "Admins can upload to media, resources, media-kit"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id IN ('media', 'resources', 'media-kit')
  AND (SELECT public.has_role((SELECT auth.uid()), 'admin'))
);

CREATE POLICY "Admins can update media, resources, media-kit"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id IN ('media', 'resources', 'media-kit')
  AND (SELECT public.has_role((SELECT auth.uid()), 'admin'))
);

CREATE POLICY "Admins can delete from media, resources, media-kit"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id IN ('media', 'resources', 'media-kit')
  AND (SELECT public.has_role((SELECT auth.uid()), 'admin'))
);