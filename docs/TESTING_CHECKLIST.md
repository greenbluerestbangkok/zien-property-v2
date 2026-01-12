# ✅ Setup & Testing Checklist - ZIEN Property

## 📋 **Pre-Flight Checklist**

### 1️⃣ Environment Variables Setup

```bash
# Open .env.local and verify all keys are set:
cat .env.local
```

**Required Variables:**

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Development Mode (remove for production)
NEXT_PUBLIC_DEV_MODE=true

# Google Maps (get from console.cloud.google.com)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...
```

**Status:**

- [ ] Supabase URL set
- [ ] Anon Key set
- [ ] Service Role Key set
- [ ] Dev Mode enabled
- [ ] Google Maps Key set (optional for now)

---

### 2️⃣ Supabase Storage Setup

**Option A: Via Supabase Dashboard** (Recommended)

```
1. Go to: https://supabase.com/dashboard
2. Select your project
3. Click "Storage" in left sidebar
4. Click "New Bucket" button
5. Name: property-images
6. ✅ Enable "Public bucket"
7. File size limit: 5242880 (5MB)
8. Allowed MIME types: image/png, image/jpeg, image/jpg, image/webp
9. Click "Create bucket"
```

**Option B: Via SQL**

```bash
# Copy SQL file content
cat supabase/storage-setup.sql

# Go to Supabase Dashboard → SQL Editor
# Paste and run the SQL
```

**Verify:**

```sql
SELECT * FROM storage.buckets WHERE id = 'property-images';
```

**Status:**

- [ ] Bucket created
- [ ] Public access enabled
- [ ] RLS policies set

---

### 3️⃣ Google Maps API Setup

**Steps:**

1. Go to: <https://console.cloud.google.com/>
2. Create project: "ZIEN Property"
3. Enable APIs:
   - ✅ Maps JavaScript API
   - ✅ Places API  
   - ✅ Geocoding API
4. Create Credentials → API Key
5. Copy key to `.env.local`
6. (Optional) Restrict key to localhost:3000

**Details:** See `docs/GOOGLE_MAPS_SETUP.md`

**Status:**

- [ ] Project created
- [ ] APIs enabled
- [ ] API key generated
- [ ] Added to .env.local
- [ ] Restrictions set (optional)

---

## 🧪 **Testing Checklist**

### Test 1: Dev Server Starts

```bash
npm run dev
```

**Expected:**

- ✅ Server starts on <http://localhost:3000>
- ✅ No compilation errors
- ✅ TypeScript compiles successfully

**Status:**

- [ ] Server running
- [ ] No errors in console

---

### Test 2: Admin Dashboard Access

```
URL: http://localhost:3000/admin
```

**Expected:**

- ✅ Dashboard loads
- ✅ Shows statistics (total properties, leads, etc.)
- ✅ Navigation works

**Status:**

- [ ] Dashboard accessible
- [ ] Statistics display
- [ ] No console errors

---

### Test 3: Property List Page

```
URL: http://localhost:3000/admin/properties
```

**Expected:**

- ✅ Property list loads
- ✅ Can see existing properties
- ✅ "Add New Property" button visible
- ✅ Search works

**Status:**

- [ ] List loads
- [ ] Properties visible
- [ ] Search functional

---

### Test 4: New Property Form

```
URL: http://localhost:3000/admin/properties/new
```

**Check each section:**

#### 4.1 Basic Information Section

- [ ] Title input
- [ ] Property type dropdown (บ้านเดี่ยว, คอนโด, etc.)
- [ ] Listing type dropdown (ขาย, เช่า)
- [ ] Description textarea

#### 4.2 Pricing Section

- [ ] Price (sale) input
- [ ] Price (rent) input

#### 4.3 Details Section

- [ ] Bedrooms number input
- [ ] Bathrooms number input
- [ ] Floor area input
- [ ] Land area input
- [ ] Floor number input
- [ ] Year built input

#### 4.4 Location Section ⭐ **NEW**

**Without Google Maps API Key:**

- [ ] Address autocomplete input visible
- [ ] Map container visible (gray box)
- [ ] Coordinates display visible
- [ ] District input
- [ ] Province dropdown
- [ ] Postal code input

**With Google Maps API Key:**

- [ ] Map loads correctly
- [ ] Can search address
- [ ] Autocomplete suggestions appear
- [ ] Can drag marker
- [ ] Coordinates update on drag
- [ ] Address updates on selection

#### 4.5 Features Section

- [ ] Feature checkboxes visible
- [ ] Can select multiple features
- [ ] Selected features highlight

#### 4.6 Image Upload Section ⭐ **NEW**

- [ ] Upload area visible
- [ ] Shows "คลิกหรือลากไฟล์มาที่นี่"
- [ ] Counter shows (0/10)
- [ ] Empty state message: "ยังไม่มีรูปภาพ"

**After selecting images:**

- [ ] Preview images appear
- [ ] First image shows "รูปหลัก" badge
- [ ] Delete button (X) appears on hover
- [ ] Reorder buttons (← →) work
- [ ] Counter updates (e.g., 3/10)

#### 4.7 Status & SEO Section

- [ ] Status dropdown
- [ ] "Featured Property" checkbox
- [ ] Meta title input (with character count)
- [ ] Meta description textarea (with character count)

---

### Test 5: Create Property (Full Flow)

**Steps:**

1. Fill all required fields
2. Upload at least 1 image  
3. Select province
4. Click "เผยแพร่" (Publish)

**Expected:**

- ✅ Success toast appears
- ✅ Redirects to /admin/properties
- ✅ New property appears in list
- ✅ Property has correct status

**Status:**

- [ ] Property created successfully
- [ ] Redirected to list
- [ ] Property visible in admin
- [ ] Property visible on public site (/properties)

---

### Test 6: Image Upload (Real Upload)

**Prerequisites:**

- [ ] Supabase Storage bucket created
- [ ] RLS policies set

**Steps:**

1. Open new property form
2. Click upload area OR drag image file
3. Wait for upload

**Expected:**

- ✅ Upload progress indicated
- ✅ Success toast: "อัพโหลด X รูปเรียบร้อย"
- ✅ Image preview appears with URL (not base64)
- ✅ URL format: <https://xxxxx.supabase.co/storage/v1/object/public/property-images/>...
- ✅ Can delete uploaded image
- ✅ Can reorder images

**Troubleshooting:**
If upload fails, check:

```typescript
// Browser console should show:
// POST /api/upload → 200 OK
// Response: { success: true, data: { url: "https://...", path: "..." } }
```

**Status:**

- [ ] Can select image
- [ ] Upload succeeds
- [ ] Preview shows
- [ ] URL is from Supabase
- [ ] Delete works
- [ ] Reorder works

---

### Test 7: Map Integration

**Prerequisites:**

- [ ] Google Maps API Key set
- [ ] APIs enabled (Maps, Places, Geocoding)

**Steps:**

1. Open new property form
2. Scroll to location section
3. Type address in search field

**Expected:**

- ✅ Map loads (not gray placeholder)
- ✅ Autocomplete suggestions appear
- ✅ Selecting address moves marker
- ✅ Can drag marker
- ✅ Coordinates update
- ✅ Address field updates

**Troubleshooting:**
If map doesn't load:

- Check browser console for errors
- Verify API key in .env.local
- Restart dev server: `npm run dev`
- Check Google Cloud Console quotas

**Status:**

- [ ] Map loads
- [ ] Autocomplete works
- [ ] Marker draggable
- [ ] Coordinates update
- [ ] No console errors

---

### Test 8: Public Website

```
URL: http://localhost:3000/properties
```

**Expected:**

- ✅ Shows list of available properties
- ✅ Only shows properties with status="available"
- ✅ Search works
- ✅ Filter works
- ✅ Images display correctly

**Status:**

- [ ] Public list shows
- [ ] Correct filtering
- [ ] Images load

---

### Test 9: Property Detail Page

```
URL: http://localhost:3000/properties/[slug]
```

**Expected:**

- ✅ Property details display
- ✅ Image gallery works
- ✅ Map shows property location
- ✅ Contact form visible

**Status:**

- [ ] Detail page loads
- [ ] All information displays
- [ ] Images work

---

## 🐛 **Common Issues & Solutions**

### Issue: "Map not loading"

**Symptoms:** Gray box instead of map
**Solutions:**

1. Check API key is set in `.env.local`
2. Verify APIs are enabled in Google Cloud
3. Restart dev server
4. Check browser console for specific error
5. Try incognito mode (clear cache)

### Issue: "Image upload fails"

**Symptoms:** Error toast, no preview
**Solutions:**

1. Check Supabase Storage bucket exists
2. Verify RLS policies
3. Check Service Role Key is correct
4. Look at Network tab for API response
5. Check file size < 5MB

### Issue: "Properties not visible on public site"

**Symptoms:** Empty list on /properties
**Solutions:**

1. Check property status is "available"
2. Verify API GET endpoint works
3. Check browser console
4. Try hard refresh (Cmd+Shift+R)

### Issue: "Cannot save property"

**Symptoms:** Form submit fails
**Solutions:**

1. Fill all required fields (*)
2. Check browser console for validation errors
3. Verify Supabase connection
4. Check Service Role Key

---

## 📊 **Testing Report Template**

```markdown
# Testing Report - ZIEN Property Admin

**Date:** [Date]
**Tester:** [Your Name]
**Environment:** Development (localhost:3000)

## Component Status

| Component | Status | Notes |
|-----------|--------|-------|
| Dashboard | ✅ / ❌ | |
| Property List | ✅ / ❌ | |
| Create Property Form | ✅ / ❌ | |
| Image Upload | ✅ / ❌ | |
| Location Map | ✅ / ❌ | |
| Public Site | ✅ / ❌ | |

## Issues Found

1. [Issue description]
   - Severity: High / Medium / Low
   - Steps to reproduce:
   - Expected:
   - Actual:

## Screenshots

[Attach relevant screenshots]

## Recommendations

[Your suggestions]
```

---

## 🚀 **Next Steps After Testing**

Once all tests pass:

1. **Remove Dev Mode**

   ```bash
   # In .env.local, remove or set to false:
   NEXT_PUBLIC_DEV_MODE=false
   ```

2. **Set up Authentication**
   - Configure Supabase Auth
   - Create admin users
   - Protect admin routes

3. **Deploy to Production**

   ```bash
   npm run build
   vercel --prod
   ```

4. **Configure Production Environment Variables**
   - Set all keys in Vercel/hosting platform
   - Update Google Maps API restrictions
   - Set up database backups

---

## 📞 **Support**

If you encounter issues:

1. Check `docs/DEVELOPMENT_SUMMARY.md`
2. Review component code
3. Check browser console
4. Check server logs
5. Verify environment variables

**Happy Testing! 🎉**
