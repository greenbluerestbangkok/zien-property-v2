# 🧪 Test Image Upload - Step by Step

## ✅ **Current Status:**

### Storage Bucket Status

- ✅ Bucket exists: `property-images`  
- ✅ Public access: Yes
- ✅ Created: 2026-01-07

### Code Status

- ✅ ImageUpload component: Created & integrated
- ✅ Upload API route: `/api/upload` (POST, DELETE)
- ✅ Storage helpers: `src/lib/supabase/storage.ts`
- ✅ Form integration: Property create/edit forms

---

## 📋 **Upload Flow:**

```
User selects file
    ↓
ImageUpload component (drag & drop or click)
    ↓
Convert to FormData
    ↓
POST /api/upload
    ↓
uploadPropertyImage() in storage.ts
    ↓
Supabase Storage bucket
    ↓
Return public URL
    ↓
Display preview in UI
```

---

## 🎯 **How to Test:**

### Option 1: Via Browser (Recommended)

```
1. Open: http://localhost:3000/admin/properties/new

2. Scroll to "รูปภาพ" section

3. Click upload area OR drag image file

4. Expected behavior:
   ✅ Upload dialog opens (if click)
   ✅ File appears in preview
   ✅ Shows loading state
   ✅ Success toast: "อัพโหลด X รูปเรียบร้อย"
   ✅ Image URL starts with: https://...supabase.co/storage/v1/object/public/property-images/...

5. Check browser Network tab:
   ✅ POST /api/upload → 200 OK
   ✅ Response contains { success: true, data: { url: "https://...", path: "..." } }
```

### Option 2: Via curl (Command Line)

```bash
# Create test image
convert -size 100x100 xc:blue /tmp/test-image.jpg

# Upload
curl -X POST http://localhost:3000/api/upload \
  -F "file=@/tmp/test-image.jpg" \
  -F "propertyId=test-$(date +%s)" \
  | jq '.'

# Expected response:
{
  "success": true,
  "data": {
    "url": "https://xxxxx.supabase.co/storage/v1/object/public/property-images/test-xxx/xxx.jpg",
    "path": "test-xxx/xxx.jpg"
  }
}
```

---

## ⚠️ **Potential Issues:**

### Issue 1: Upload fails with "Policy violation"

**Solution:**

```sql
-- Run in Supabase SQL Editor:
CREATE POLICY "Service role can upload"
ON storage.objects FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'property-images');
```

### Issue 2: Files upload but can't display

**Cause:** Bucket is not public  
**Check:**

```bash
curl http://localhost:3000/api/storage/check | jq '.property_images_config.public'
# Should return: true
```

### Issue 3: "File too large"

**Solution:** Set file size limit in Supabase Dashboard  
Storage → property-images → Settings → Max file size: 5MB

---

## 🔍 **Verify Upload Works:**

After uploading via browser:

1. **Check Supabase Dashboard:**

   ```
   Storage → property-images → Should see uploaded files
   ```

2. **Check via API:**

   ```bash
   curl http://localhost:3000/api/storage/check | jq '.buckets'
   ```

3. **Try accessing image URL:**

   ```bash
   # Copy URL from upload response
   curl -I <image-url>
   # Should return: HTTP/1.1 200 OK
   ```

---

## 📊 **Current Upload Code:**

### ImageUpload Component

```typescript
// src/components/admin/ImageUpload.tsx (line 44-69)

const uploadPromises = validFiles.map(async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("propertyId", `temp-${Date.now()}`);

    const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
    });

    const result = await response.json();
    
    if (!result.success) {
        throw new Error(result.error || "Upload failed");
    }

    return result.data.url; // Returns Supabase URL
});

const newImageUrls = await Promise.all(uploadPromises);
```

### Upload API

```typescript
// src/app/api/upload/route.ts

export async function POST(request: NextRequest) {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const propertyId = formData.get("propertyId") as string;

    const result = await uploadPropertyImage(file, propertyId);
    
    return NextResponse.json({ 
        success: true, 
        data: result // { url: "https://...", path: "..." }
    });
}
```

---

## ✅ **Expected Behavior:**

When you upload an image:

1. ✅ File appears in preview immediately
2. ✅ Loading indicator shows
3. ✅ Success toast appears
4. ✅ Image URL is from Supabase (not base64)
5. ✅ Can delete uploaded image
6. ✅ Can reorder images
7. ✅ First image shows "รูปหลัก" badge

---

## 🎯 **Answer: Can Upload Images Now?**

### ✅ **YES! Upload should work NOW because:**

1. ✅ Storage bucket exists
2. ✅ Bucket is public
3. ✅ API endpoint ready
4. ✅ Component code updated
5. ✅ Service Role key configured

### ⚠️ **Might need:**

- RLS policy for service_role (if upload fails)
- Check browser console for errors
- Verify file size < 5MB

---

## 🚀 **Ready to Test!**

**Go to:** <http://localhost:3000/admin/properties/new>  
**Scroll to:** รูปภาพ section  
**Try:** Upload an image file

**It should work! 🎉**
