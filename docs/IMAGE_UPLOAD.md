# 🖼️ Image Upload System - Setup Guide

## ✅ สิ่งที่ทำเสร็จแล้ว

1. **Storage Helper Functions** (`src/lib/supabase/storage.ts`)
   - `uploadPropertyImage()` - อัพโหลดรูปเดี่ยว
   - `uploadMultipleImages()` - อัพโหลดหลายรูป
   - `deletePropertyImage()` - ลบรูป
   - `setupStorageBucket()` - สร้าง bucket

2. **ImageUpload Component** (`src/components/admin/ImageUpload.tsx`)
   - Drag & Drop support
   - Preview รูป
   - เรียงลำดับรูป
   - ลบรูป
   - แสดง main image

3. **Upload API** (`src/app/api/upload/route.ts`)
   - `POST /api/upload` - Upload file
   - `DELETE /api/upload?path=xxx` - Delete file

4. **Integrated with Property Form**
   - แทนที่ placeholder upload ด้วย ImageUpload component
   - Support up to 10 images

---

## 🚀 วิธีการใช้งาน

### STEP 1: Setup Supabase Storage Bucket

```bash
# Option A: ใช้ Supabase Dashboard (แนะนำ)
1. ไปที่ https://supabase.com/dashboard
2. เลือก Project → Storage
3. คลิก "New Bucket"
4. ชื่อ: property-images
5. เปิด "Public bucket"
6. คลิก "Create bucket"

# Option B: ใช้ Script (ถ้า Node.js support ESM)
node scripts/setup-storage.js
```

### STEP 2: ทดสอบระบบ

```bash
# 1. เริ่ม dev server
npm run dev

# 2. เปิดหน้า Admin
open http://localhost:3000/admin/properties/new

# 3. ทดสอบอัพโหลดรูป:
#    - Drag & Drop รูปเข้าไปในกล่อง
#    - หรือคลิกเพื่อเลือกไฟล์
#    - ดูว่ารูปแสดง preview ได้
#    - ลองลบรูป
#    - ลองเรียงลำดับรูป
```

---

## 🔧 Current Implementation Status

### ✅ **ทำเสร็จแล้ว:**

- Component UI สมบูรณ์
- Drag & Drop ทำงานได้
- Preview รูปภาพ
- Reorder images
- Delete images
- Validation (type, size)

### 🚧 **ยังทำไม่เสร็จ** (ต้องแก้)

- **ยังไม่ได้ upload จริงไปยัง Supabase Storage**
- ตอนนี้แปลงเป็น base64 เก็บใน state เท่านั้น
- ต้องแก้ใน `ImageUpload.tsx` ให้เรียก API upload จริง

---

## 📝 TODO: เชื่อม Upload กับ Supabase จริง

### แก้ไข `ImageUpload.tsx`

```typescript
// ปัจจุบัน: แปลงเป็น base64
const imagePromises = validFiles.map((file) => {
    return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
    });
});

// แก้เป็น: Upload จริงไปยัง Supabase
const uploadPromises = validFiles.map(async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('propertyId', 'temp-' + Date.now()); // ใช้ temp ID ก่อน

    const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
    });

    const result = await response.json();
    if (!result.success) throw new Error(result.error);
    
    return result.data.url; // Return public URL
});

const newImageUrls = await Promise.all(uploadPromises);
```

---

## 🎯 Next Steps

1. **แก้ ImageUpload.tsx ให้ upload จริง**
   - เปลี่ยนจาก base64 เป็น API call
   - Handle loading state
   - Handle errors

2. **แก้ Property Form**
   - สร้าง temp ID สำหรับ upload ก่อนบันทึก property
   - หรือ upload หลังสร้าง property สำเร็จ

3. **Test Upload Flow**
   - Upload → Save Property → Verify on Public Site

4. **Optimize**
   - Image compression
   - Responsive images
   - CDN integration

---

## 🐛 Troubleshooting

### ปัญหา: "Bucket not found"

```bash
# Solution: สร้าง bucket ใหม่ใน Supabase Dashboard
# หรือ run setup script อีกครั้ง
```

### ปัญหา: "File too large"

```bash
# Solution: ปรับขนาดรูปก่อน upload
# หรือเพิ่ม limit ใน bucket settings
```

### ปัญหา: "RLS policy violation"

```sql
-- Solution: ตั้ง RLS policy ใน Supabase
CREATE POLICY "Anyone can upload images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'property-images');

CREATE POLICY "Anyone can view images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');
```

---

## 📚 References

- [Supabase Storage Docs](https://supabase.com/docs/guides/storage)
- [Next.js File Upload](https://nextjs.org/docs/app/building-your-application/routing/route-handlers#formdata)
- [React Dropzone](https://react-dropzone.js.org/) (Alternative library)
