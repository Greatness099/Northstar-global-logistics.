/*
# Storage bucket for shipment photographs

1. Storage
- Creates the private `shipment-photos` storage bucket (10 MB limit, images only).
- Admins (any authenticated user with an admin profile row) may upload, update and delete photos.
- Only admins may read photos; the public never sees shipment images.

2. Security
- Policies are scoped to authenticated users who have a row in administrator_profiles,
  so a stray authenticated account without admin rights cannot touch the bucket.
- Grants: storage.objects is a system table; storage policies govern access directly.
*/
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('shipment-photos', 'shipment-photos', false, 10485760, ARRAY['image/jpeg','image/png','image/webp','image/heic'])
ON CONFLICT (id) DO UPDATE
SET file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "admins can upload shipment photos" ON storage.objects;
CREATE POLICY "admins can upload shipment photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'shipment-photos'
  AND EXISTS (SELECT 1 FROM public.administrator_profiles ap WHERE ap.user_id = auth.uid())
);

DROP POLICY IF EXISTS "admins can read shipment photos" ON storage.objects;
CREATE POLICY "admins can read shipment photos"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'shipment-photos'
  AND EXISTS (SELECT 1 FROM public.administrator_profiles ap WHERE ap.user_id = auth.uid())
);

DROP POLICY IF EXISTS "admins can update shipment photos" ON storage.objects;
CREATE POLICY "admins can update shipment photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'shipment-photos'
  AND EXISTS (SELECT 1 FROM public.administrator_profiles ap WHERE ap.user_id = auth.uid())
)
WITH CHECK (
  bucket_id = 'shipment-photos'
  AND EXISTS (SELECT 1 FROM public.administrator_profiles ap WHERE ap.user_id = auth.uid())
);

DROP POLICY IF EXISTS "admins can delete shipment photos" ON storage.objects;
CREATE POLICY "admins can delete shipment photos"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'shipment-photos'
  AND EXISTS (SELECT 1 FROM public.administrator_profiles ap WHERE ap.user_id = auth.uid())
);
