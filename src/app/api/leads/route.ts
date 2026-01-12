import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();

        const name = formData.get('name') as string;
        const phone = formData.get('phone') as string;
        const email = formData.get('email') as string | null;
        const message = formData.get('message') as string | null;
        const propertyId = formData.get('property_id') as string;
        const source = formData.get('source') as string || 'website';

        // Validation
        if (!name || !phone) {
            return NextResponse.json(
                { error: 'กรุณากรอกชื่อและเบอร์โทรศัพท์' },
                { status: 400 }
            );
        }

        const supabase = await createClient();

        // Insert lead into database
        const { data, error } = await supabase
            .from('leads')
            .insert([
                {
                    name: name.trim(),
                    phone: phone.trim(),
                    email: email?.trim() || null,
                    message: message?.trim() || null,
                    property_id: propertyId || null,
                    source: source,
                    status: 'new',
                    is_read: false,
                }
            ])
            .select()
            .single();

        if (error) {
            console.error('Error creating lead:', error);
            return NextResponse.json(
                { error: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' },
                { status: 500 }
            );
        }

        // Success - redirect back to property page
        const referer = request.headers.get('referer');
        if (referer) {
            return NextResponse.redirect(new URL(`${referer}?success=true`, request.url));
        }

        return NextResponse.json(
            {
                success: true,
                message: 'บันทึกข้อมูลเรียบร้อย เจ้าหน้าที่จะติดต่อกลับโดยเร็ว',
                data
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('Error processing lead:', error);
        return NextResponse.json(
            { error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' },
            { status: 500 }
        );
    }
}
