/**
 * Setup script for Supabase Storage
 * Run this once to create the storage bucket
 * 
 * Usage: node scripts/setup-storage.js
 */

import { createAdminClient } from '../src/lib/supabase/server.js';

async function setupStorage() {
    console.log('🚀 Setting up Supabase Storage...\n');

    try {
        const supabase = createAdminClient();
        const BUCKET_NAME = 'property-images';

        // Check if bucket exists
        const { data: buckets } = await supabase.storage.listBuckets();
        const bucketExists = buckets?.some(b => b.name === BUCKET_NAME);

        if (bucketExists) {
            console.log(`✅ Bucket "${BUCKET_NAME}" already exists`);
        } else {
            // Create bucket
            const { data, error } = await supabase.storage.createBucket(BUCKET_NAME, {
                public: true,
                fileSizeLimit: 5242880, // 5MB
                allowedMimeTypes: [
                    'image/png',
                    'image/jpeg',
                    'image/jpg',
                    'image/webp'
                ],
            });

            if (error) throw error;

            console.log(`✅ Created bucket "${BUCKET_NAME}"`);
        }

        // Set public access policy
        console.log('\n📋 Bucket Details:');
        console.log(`   Name: ${BUCKET_NAME}`);
        console.log(`   Public: Yes`);
        console.log(`   Max Size: 5MB`);
        console.log(`   Allowed: PNG, JPG, WEBP`);
        console.log('\n✨ Setup complete!');
        console.log('\n📝 Next steps:');
        console.log('   1. Go to Supabase Dashboard → Storage');
        console.log(`   2. Verify "${BUCKET_NAME}" bucket exists`);
        console.log('   3. Check that public access is enabled');
        console.log('   4. Test uploading an image via Admin Panel\n');

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

setupStorage();
