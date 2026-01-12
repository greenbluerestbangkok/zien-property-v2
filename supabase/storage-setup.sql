-- ============================================
-- Supabase Storage Setup for ZIEN Property
-- ============================================
-- 
-- This file contains SQL commands to set up storage
-- Run this in Supabase SQL Editor or Dashboard
--

-- 1. Create storage bucket (via SQL)
-- NOTE: In Supabase Dashboard, you can also create via UI:
--   Storage -> New Bucket -> Name: "property-images" -> Public: Yes

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'property-images',
    'property-images',
    true,
    5242880, -- 5MB in bytes
    ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

-- 2. Enable RLS on storage.objects
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing policies if any
DROP POLICY IF EXISTS "Public can view property images" ON storage.objects;
DROP POLICY IF EXISTS "Admin can upload property images" ON storage.objects;
DROP POLICY IF EXISTS "Admin can update property images" ON storage.objects;
DROP POLICY IF EXISTS "Admin can delete property images" ON storage.objects;

-- 4. Create RLS Policies for property-images bucket

-- Allow anyone to view/download images (public access)
CREATE POLICY "Public can view property images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'property-images');

-- Allow authenticated users (admin) to upload
CREATE POLICY "Admin can upload property images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'property-images');

-- Allow service role to upload (for API routes using admin client)
CREATE POLICY "Service role can upload property images"
ON storage.objects FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'property-images');

-- Allow authenticated users to update their own files
CREATE POLICY "Admin can update property images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'property-images')
WITH CHECK (bucket_id = 'property-images');

-- Allow authenticated users to delete
CREATE POLICY "Admin can delete property images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'property-images');

-- Allow service role to delete (for API routes)
CREATE POLICY "Service role can delete property images"
ON storage.objects FOR DELETE
TO service_role
USING (bucket_id = 'property-images');

-- ============================================
-- Verification Queries
-- ============================================

-- Check if bucket exists
SELECT * FROM storage.buckets WHERE id = 'property-images';

-- Check policies
SELECT * FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage';

-- List all files in bucket (after upload)
SELECT * FROM storage.objects WHERE bucket_id = 'property-images';

-- ============================================
-- Alternative: Create via Supabase Dashboard
-- ============================================
--
-- If you prefer UI:
-- 1. Go to https://supabase.com/dashboard
-- 2. Select your project
-- 3. Click "Storage" in sidebar
-- 4. Click "New Bucket"
-- 5. Name: property-images
-- 6. Enable "Public bucket"
-- 7. Click "Create bucket"
-- 8. The RLS policies above will still need to be run
--
