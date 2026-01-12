import { NextRequest, NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";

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

// GET - Fetch single property
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        // Use admin client to bypass RLS
        const supabase = createAdminClient();

        const { data: property, error } = await supabase
            .from("properties")
            .select(`
                *,
                locations(*),
                property_details(*),
                media(*)
            `)
            .eq("id", id)
            .single();

        if (error) throw error;

        return NextResponse.json({
            success: true,
            data: property,
        });
    } catch (error: any) {
        console.error("Error fetching property:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// PUT - Update property
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = createAdminClient();
        const body = await request.json();

        // Map status to valid database enum
        const dbStatus = statusMap[body.status] || body.status;

        // 1. Update property
        const { error: propertyError } = await supabase
            .from("properties")
            .update({
                title: body.title,
                description: body.description,
                type: body.property_type,
                listing_type: body.listing_type,
                price: parseFloat(body.price_sale || body.price_rent || 0),
                status: dbStatus,
                is_featured: body.is_featured || false,
                updated_at: new Date().toISOString(),
            })
            .eq("id", id);

        if (propertyError) throw propertyError;

        // 2. Update location
        if (body.address) {
            const { error: locationError } = await supabase
                .from("locations")
                .upsert({
                    property_id: id,
                    address: body.address,
                    district: body.district,
                    province: body.province,
                    postal_code: body.postal_code,
                    latitude: body.latitude ? parseFloat(body.latitude) : null,
                    longitude: body.longitude ? parseFloat(body.longitude) : null,
                }, { onConflict: "property_id" });

            if (locationError) console.error("Location error:", locationError);
        }

        // 3. Update property details
        const { error: detailsError } = await supabase
            .from("property_details")
            .upsert({
                property_id: id,
                bedrooms: body.bedrooms ? parseInt(body.bedrooms) : 0,
                bathrooms: body.bathrooms ? parseInt(body.bathrooms) : 0,
                sq_m: body.floor_area ? parseFloat(body.floor_area) : null,
                land_size: body.land_area ? parseFloat(body.land_area) : null,
                floor_number: body.floor_number ? parseInt(body.floor_number) : null,
                total_floors: body.total_floors ? parseInt(body.total_floors) : null,
                year_built: body.year_built ? parseInt(body.year_built) : null,
            }, { onConflict: "property_id" });

        if (detailsError) console.error("Details error:", detailsError);

        return NextResponse.json({
            success: true,
            message: "อัปเดตทรัพย์สินสำเร็จ",
        });
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// DELETE - Delete property
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const supabase = createAdminClient();

        // Delete related data first (cascade should handle this, but being explicit)
        await supabase.from("media").delete().eq("property_id", id);
        await supabase.from("property_details").delete().eq("property_id", id);
        await supabase.from("locations").delete().eq("property_id", id);

        // Delete property
        const { error } = await supabase
            .from("properties")
            .delete()
            .eq("id", id);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            message: "ลบทรัพย์สินสำเร็จ",
        });
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
