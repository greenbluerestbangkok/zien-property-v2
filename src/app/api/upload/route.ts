import { NextRequest, NextResponse } from "next/server";
import { uploadPropertyImage, deletePropertyImage } from "@/lib/supabase/storage";

// Upload image
export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File;
        const propertyId = formData.get("propertyId") as string;

        if (!file) {
            return NextResponse.json(
                { success: false, error: "ไม่พบไฟล์" },
                { status: 400 }
            );
        }

        if (!propertyId) {
            return NextResponse.json(
                { success: false, error: "ไม่พบ Property ID" },
                { status: 400 }
            );
        }

        const result = await uploadPropertyImage(file, propertyId);

        return NextResponse.json({
            success: true,
            data: result,
        });
    } catch (error: any) {
        console.error("Upload error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// Delete image
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const path = searchParams.get("path");

        if (!path) {
            return NextResponse.json(
                { success: false, error: "ไม่พบ path" },
                { status: 400 }
            );
        }

        await deletePropertyImage(path);

        return NextResponse.json({
            success: true,
            message: "ลบรูปภาพสำเร็จ",
        });
    } catch (error: any) {
        console.error("Delete error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
