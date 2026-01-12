import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

// Map frontend status to database enum values
const statusMap: Record<string, string> = {
    active: "available",
    draft: "pending",
    published: "available",
    inactive: "inactive",
    available: "available",
    pending: "pending",
    sold: "sold",
    rented: "rented",
};

// GET - Fetch all properties (for public display)
export async function GET() {
    try {
        const supabase = createAdminClient();

        const { data: properties, error } = await supabase
            .from("properties")
            .select(`
                *,
                locations(*),
                property_details(*),
                media(*)
            `)
            .eq("status", "available") // Only show available properties
            .order("created_at", { ascending: false });

        if (error) throw error;

        return NextResponse.json({
            success: true,
            data: properties || [],
        });
    } catch (error: any) {
        console.error("Error fetching properties:", error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || "เกิดข้อผิดพลาดในการดึงข้อมูล",
            },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        // Use admin client to bypass RLS
        const supabase = createAdminClient();

        const body = await request.json();

        // Generate slug from title
        const slug = body.title
            .toLowerCase()
            .replace(/[^\u0E00-\u0E7Fa-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            + "-" + Date.now();

        // Map status to valid database enum
        const dbStatus = statusMap[body.status] || "available";

        // 1. Insert property
        const { data: property, error: propertyError } = await supabase
            .from("properties")
            .insert({
                title: body.title,
                slug: slug,
                description: body.description,
                type: body.property_type,
                listing_type: body.listing_type,
                price: parseFloat(body.price_sale || body.price_rent || 0),
                status: dbStatus,
                is_featured: body.is_featured || false,
            })
            .select()
            .single();

        if (propertyError) {
            console.error("Property error:", propertyError);
            throw propertyError;
        }

        // 2. Insert location
        if (body.address) {
            const { error: locationError } = await supabase
                .from("locations")
                .insert({
                    property_id: property.id,
                    address: body.address,
                    district: body.district,
                    province: body.province,
                    postal_code: body.postal_code,
                    latitude: body.latitude ? parseFloat(body.latitude) : null,
                    longitude: body.longitude ? parseFloat(body.longitude) : null,
                });

            if (locationError) {
                console.error("Location error:", locationError);
            }
        }

        // 3. Insert property details
        const { error: detailsError } = await supabase
            .from("property_details")
            .insert({
                property_id: property.id,
                bedrooms: body.bedrooms ? parseInt(body.bedrooms) : 0,
                bathrooms: body.bathrooms ? parseInt(body.bathrooms) : 0,
                sq_m: body.floor_area ? parseFloat(body.floor_area) : null,
                land_size: body.land_area ? parseFloat(body.land_area) : null,
                floor_number: body.floor_number ? parseInt(body.floor_number) : null,
                total_floors: body.total_floors ? parseInt(body.total_floors) : null,
                year_built: body.year_built ? parseInt(body.year_built) : null,
            });

        if (detailsError) {
            console.error("Details error:", detailsError);
        }

        // 4. Insert media (if images provided)
        if (body.images && body.images.length > 0) {
            const mediaRecords = body.images.map((url: string, index: number) => ({
                property_id: property.id,
                url: url,
                type: "image" as const,
                is_main: index === 0,
                sort_order: index,
            }));

            const { error: mediaError } = await supabase
                .from("media")
                .insert(mediaRecords);

            if (mediaError) {
                console.error("Media error:", mediaError);
            }
        }

        return NextResponse.json({
            success: true,
            data: property,
            message: "สร้างทรัพย์สินสำเร็จ",
        });
    } catch (error: any) {
        console.error("Error creating property:", error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || "เกิดข้อผิดพลาดในการสร้างทรัพย์สิน",
            },
            { status: 500 }
        );
    }
}
