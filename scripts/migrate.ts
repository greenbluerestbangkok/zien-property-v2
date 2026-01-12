
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing Supabase credentials in .env.local');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function migrate() {
    console.log('🚀 Starting migration...');

    try {
        // Read data file
        const dataPath = path.resolve(__dirname, '../data-to-migrate.json');
        const rawData = fs.readFileSync(dataPath, 'utf-8');
        const data = JSON.parse(rawData);

        console.log(`📦 Found ${data.properties.length} properties to migrate`);

        // Migrate Properties
        for (const prop of data.properties) {
            console.log(`Processing: ${prop.title}`);

            const slug = prop.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Math.random().toString(36).substring(7);

            // 1. Insert into 'properties' (Main table)
            const { data: insertedProp, error: propError } = await supabase
                .from('properties')
                .insert({
                    title: prop.title,
                    slug: slug,
                    description: prop.description,
                    type: prop.property_type,
                    listing_type: prop.listing_type, // 'sale', 'rent'
                    price: prop.price_sale || prop.price_rent,
                    status: 'available',
                    is_featured: prop.is_featured,
                    created_at: new Date(),
                    updated_at: new Date()
                })
                .select()
                .single();

            if (propError) {
                console.error(`❌ Error inserting property ${prop.title}:`, propError.message);
                continue;
            }

            console.log(`   ✅ Inserted property ID: ${insertedProp.id}`);

            // 2. Insert into 'locations' (Address)
            // Correct columns: property_id, address, district, province, postal_code
            // Note: 'city' and 'state' do NOT exist.
            const { error: locError } = await supabase
                .from('locations')
                .insert({
                    property_id: insertedProp.id,
                    address: prop.address,
                    district: prop.district,
                    province: prop.province // Correct column name
                    // postal_code: prop.postal_code // If available
                });

            if (locError) {
                console.error(`   ⚠️ Error inserting location:`, locError.message);
            } else {
                console.log(`   ✅ Inserted location`);
            }

            // 3. Insert into 'property_details' (Details)
            // Correct columns: property_id, sq_m, land_sq_m, bedrooms, bathrooms
            const { error: detailError } = await supabase
                .from('property_details')
                .insert({
                    property_id: insertedProp.id,
                    bedrooms: prop.bedrooms,
                    bathrooms: prop.bathrooms,
                    sq_m: prop.floor_area, // Mapped from floor_area
                    land_sq_m: prop.land_area // Mapped from land_area
                });

            if (detailError) {
                console.error(`   ⚠️ Error inserting details:`, detailError.message);
            } else {
                console.log(`   ✅ Inserted details`);
            }

            // 4. Insert into 'media' (Images)
            if (prop.images && prop.images.length > 0) {
                const imageInserts = prop.images.map((url: string, index: number) => ({
                    property_id: insertedProp.id,
                    url: url,
                    display_order: index,
                    is_main: index === 0,
                    type: 'image'
                }));

                const { error: imgError } = await supabase
                    .from('media')
                    .insert(imageInserts);

                if (imgError) {
                    console.error(`   ⚠️ Error inserting images:`, imgError.message);
                } else {
                    console.log(`   ✅ Inserted ${imageInserts.length} images`);
                }
            }
        }

        console.log('✅ Migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error);
    }
}

migrate();
