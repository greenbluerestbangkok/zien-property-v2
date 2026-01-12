import { createAdminClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const supabase = createAdminClient();

        // List all buckets
        const { data: buckets, error } = await supabase.storage.listBuckets();

        if (error) throw error;

        const propertyBucket = buckets?.find(b => b.name === 'property-images');

        return NextResponse.json({
            success: true,
            buckets: buckets?.map(b => ({
                name: b.name,
                public: b.public,
                file_size_limit: b.file_size_limit
            })),
            property_images_exists: !!propertyBucket,
            property_images_config: propertyBucket || null
        });
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
