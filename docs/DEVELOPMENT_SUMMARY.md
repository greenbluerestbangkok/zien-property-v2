# 📚 Complete Development Summary - ZIEN Property

## 🎯 **Overview**

เอกสารสรุปการพัฒนาเว็บไซต์ ZIEN Property Admin Panel ทั้งหมด พร้อมโค้ดและขั้นตอนครบถ้วน

---

## ✅ **Phase 1: CRUD Implementation (COMPLETED)**

### 1.1 Database Setup

**Files:**

- `src/lib/supabase/server.ts` - Supabase client functions
- `src/lib/supabase/client.ts` - Browser client

**Code:**

```typescript
// src/lib/supabase/server.ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

export async function createClient() {
    const cookieStore = await cookies();
    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        cookieStore.set(name, value, options)
                    );
                },
            },
        }
    );
}

export function createAdminClient() {
    return createSupabaseClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false
            }
        }
    );
}
```

### 1.2 API Routes

**Files:**

- `src/app/api/properties/route.ts` - GET, POST
- `src/app/api/properties/[id]/route.ts` - GET, PUT, DELETE

**Key Features:**

- ✅ Status mapping (`active` → `available`, `draft` → `pending`)
- ✅ Admin client bypass RLS
- ✅ Error handling
- ✅ Validation

**Code Snippet:**

```typescript
// Status mapping
const statusMap: Record<string, string> = {
    active: "available",
    draft: "pending",
    published: "available",
    inactive: "inactive",
    sold: "sold",
    rented: "rented",
};

// GET - Fetch all properties
export async function GET() {
    const supabase = createAdminClient();
    const { data, error } = await supabase
        .from("properties")
        .select(`*, locations(*), property_details(*), media(*)`)
        .eq("status", "available")
        .order("created_at", { ascending: false });
    
    return NextResponse.json({ success: true, data });
}

// POST - Create property
export async function POST(request: NextRequest) {
    const supabase = createAdminClient();
    const body = await request.json();
    const dbStatus = statusMap[body.status] || "available";
    // ... insert logic
}
```

### 1.3 Admin Pages

**Files:**

- `src/app/(admin)/admin/page.tsx` - Dashboard
- `src/app/(admin)/admin/properties/page.tsx` - Property List
- `src/app/(admin)/admin/properties/new/page.tsx` - Create Property
- `src/app/(admin)/admin/leads/page.tsx` - Leads Management

**Fix Applied:**

```typescript
// Change all admin pages from createClient() to createAdminClient()
const { createAdminClient } = await import("@/lib/supabase/server");
const supabase = createAdminClient();
```

---

## ✅ **Phase 2: Image Upload System (COMPLETED)**

### 2.1 Storage Helper

**File:** `src/lib/supabase/storage.ts`

```typescript
import { createAdminClient } from "./server";

const BUCKET_NAME = "property-images";

export async function uploadPropertyImage(file: File, propertyId: string) {
    const supabase = createAdminClient();
    const fileExt = file.name.split(".").pop();
    const fileName = `${propertyId}/${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(fileName, file, {
            cacheControl: "3600",
            upsert: false,
        });

    if (error) throw new Error(`Upload failed: ${error.message}`);

    const { data: { publicUrl } } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(data.path);

    return { url: publicUrl, path: data.path };
}

export async function deletePropertyImage(path: string) {
    const supabase = createAdminClient();
    const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([path]);
    
    if (error) throw new Error(`Delete failed: ${error.message}`);
}
```

### 2.2 Upload API

**File:** `src/app/api/upload/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { uploadPropertyImage, deletePropertyImage } from "@/lib/supabase/storage";

export async function POST(request: NextRequest) {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const propertyId = formData.get("propertyId") as string;

    const result = await uploadPropertyImage(file, propertyId);
    return NextResponse.json({ success: true, data: result });
}

export async function DELETE(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path");
    
    await deletePropertyImage(path!);
    return NextResponse.json({ success: true });
}
```

### 2.3 ImageUpload Component

**File:** `src/components/admin/ImageUpload.tsx`

**Features:**

- ✅ Drag & Drop
- ✅ Preview images
- ✅ Delete images
- ✅ Reorder images (← →)
- ✅ Main image badge
- ✅ File validation (type, size)
- ✅ Progress indication

**Key Code:**

```typescript
// Upload to Supabase
const uploadPromises = validFiles.map(async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("propertyId", `temp-${Date.now()}`);

    const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
    });

    const result = await response.json();
    if (!result.success) throw new Error(result.error);
    
    return result.data.url;
});

const newImageUrls = await Promise.all(uploadPromises);
onImagesChange([...images, ...newImageUrls]);
```

### 2.4 Supabase Storage Setup

**SQL Commands:**

```sql
-- Create bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true)
ON CONFLICT (id) DO NOTHING;

-- RLS Policies
CREATE POLICY "Anyone can view images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');

CREATE POLICY "Admin can upload images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'property-images');

CREATE POLICY "Admin can delete images"
ON storage.objects FOR DELETE
USING (bucket_id = 'property-images');
```

**Or via Supabase Dashboard:**

1. Go to Storage
2. Create Bucket: `property-images`
3. Enable "Public bucket"
4. Set policies

---

## ✅ **Phase 3: Map Integration (COMPLETED)**

### 3.1 Install Google Maps

```bash
npm install @googlemaps/js-api-loader
```

### 3.2 LocationPicker Component

**File:** `src/components/admin/LocationPicker.tsx`

**Features:**

- ✅ Google Maps integration
- ✅ Address autocomplete
- ✅ Draggable marker
- ✅ Reverse geocoding
- ✅ Coordinate display

**Key Code:**

```typescript
"use client";

import { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";

export function LocationPicker({ address, latitude, longitude, onAddressChange, onCoordinatesChange }) {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [marker, setMarker] = useState<google.maps.Marker | null>(null);

    useEffect(() => {
        const initMap = async () => {
            const loader = new Loader({
                apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
                version: "weekly",
                libraries: ["places"],
            });

            // @ts-ignore
            await loader.load();

            const center = latitude && longitude
                ? { lat: parseFloat(latitude), lng: parseFloat(longitude) }
                : { lat: 13.7563, lng: 100.5018 }; // Bangkok

            const mapInstance = new google.maps.Map(mapRef.current!, {
                center,
                zoom: 15,
            });

            const markerInstance = new google.maps.Marker({
                map: mapInstance,
                position: center,
                draggable: true,
            });

            // Update on drag
            markerInstance.addListener("dragend", () => {
                const pos = markerInstance.getPosition();
                if (pos) {
                    onCoordinatesChange(pos.lat(), pos.lng());
                    reverseGeocode(pos.lat(), pos.lng());
                }
            });

            // Autocomplete
            const autocomplete = new google.maps.places.Autocomplete(inputRef.current!, {
                componentRestrictions: { country: "th" },
            });

            autocomplete.addListener("place_changed", () => {
                const place = autocomplete.getPlace();
                if (place.geometry?.location) {
                    const lat = place.geometry.location.lat();
                    const lng = place.geometry.location.lng();
                    mapInstance.setCenter({ lat, lng });
                    markerInstance.setPosition({ lat, lng });
                    onCoordinatesChange(lat, lng);
                }
            });
        };

        initMap();
    }, []);

    return (
        <div>
            <Input ref={inputRef} value={address} onChange={...} />
            <div ref={mapRef} className="w-full h-80 rounded-lg" />
        </div>
    );
}
```

### 3.3 Environment Variables

**File:** `.env.local`

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Development
NEXT_PUBLIC_DEV_MODE=true

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 3.4 Google Maps Setup Steps

1. Go to <https://console.cloud.google.com/>
2. Create project: "ZIEN Property"
3. Enable APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create API Key
5. Add restrictions (localhost:3000, production domain)
6. Copy key to `.env.local`

---

## 🎨 **Phase 4: UI Improvements**

### 4.1 Completed UI Components

- ✅ ImageUpload with drag & drop
- ✅ LocationPicker with Google Maps
- ✅ Property Form (comprehensive)
- ✅ Dashboard with statistics
- ✅ Property List with filters
- ✅ Leads Management

### 4.2 Design System

**Colors:**

- Primary: `#11224E` (Navy Blue)
- Secondary: `#C9A86C` (Gold)
- Success: Green shades
- Error: Red shades

**Components Used:**

- shadcn/ui components
- Lucide icons
- Toast notifications (sonner)

---

## 📦 **Phase 5: Deployment Checklist**

### 5.1 Pre-deployment

- [ ] Remove `NEXT_PUBLIC_DEV_MODE=true`
- [ ] Set up proper authentication
- [ ] Configure RLS policies
- [ ] Test all CRUD operations
- [ ] Verify image uploads
- [ ] Test map functionality

### 5.2 Environment Variables for Production

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
```

### 5.3 Build & Deploy

```bash
# Build
npm run build

# Deploy to Vercel
vercel --prod

# Or deploy to other platforms
npm run start
```

---

## 🐛 **Known Issues & Solutions**

### Issue 1: Properties not visible in Public site

**Solution:** Added GET endpoint with Admin Client

```typescript
export async function GET() {
    const supabase = createAdminClient();
    // ... fetch available properties
}
```

### Issue 2: Image upload shows base64 instead of URL

**Solution:** Updated ImageUpload to call `/api/upload`

```typescript
const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
});
```

### Issue 3: Map not loading

**Solutions:**

- Check API key is set in `.env.local`
- Enable required APIs in Google Cloud Console
- Restart dev server after adding key

---

## 📚 **Complete File Structure**

```
zien-property-v2/
├── src/
│   ├── app/
│   │   ├── (admin)/
│   │   │   └── admin/
│   │   │       ├── page.tsx (Dashboard)
│   │   │       ├── properties/
│   │   │       │   ├── page.tsx (List)
│   │   │       │   ├── new/page.tsx (Create)
│   │   │       │   └── [id]/edit/page.tsx (Edit)
│   │   │       └── leads/
│   │   │           └── page.tsx
│   │   ├── (public)/
│   │   │   └── properties/
│   │   │       ├── page.tsx
│   │   │       └── [slug]/page.tsx
│   │   └── api/
│   │       ├── properties/
│   │       │   ├── route.ts (GET, POST)
│   │       │   └── [id]/route.ts (GET, PUT, DELETE)
│   │       └── upload/
│   │           └── route.ts (POST, DELETE)
│   ├── components/
│   │   ├── admin/
│   │   │   ├── ImageUpload.tsx
│   │   │   └── LocationPicker.tsx
│   │   └── ui/ (shadcn components)
│   └── lib/
│       └── supabase/
│           ├── server.ts
│           ├── client.ts
│           └── storage.ts
├── docs/
│   ├── IMAGE_UPLOAD.md
│   ├── GOOGLE_MAPS_SETUP.md
│   └── DEVELOPMENT_SUMMARY.md (this file)
├── .env.local
└── package.json
```

---

## 🚀 **Quick Start Commands**

```bash
# Install dependencies
npm install

# Install Google Maps
npm install @googlemaps/js-api-loader

# Setup environment
cp .env.example .env.local
# Edit .env.local with your keys

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

---

## 📖 **Next Steps Recommendations**

### Priority 1: Authentication

- [ ] Set up Supabase Auth
- [ ] Create login page
- [ ] Protected routes
- [ ] Role-based access

### Priority 2: Advanced Features

- [ ] Property search & filters
- [ ] Pagination
- [ ] Export data (CSV)
- [ ] Analytics dashboard

### Priority 3: Optimization

- [ ] Image optimization
- [ ] SEO (meta tags, sitemap)
- [ ] Performance optimization
- [ ] Mobile responsive

### Priority 4: Testing

- [ ] E2E tests (Playwright)
- [ ] Unit tests (Jest)
- [ ] API tests
- [ ] Browser compatibility

---

## 💡 **Tips & Best Practices**

1. **Always use Admin Client for write operations**

   ```typescript
   const supabase = createAdminClient(); // For INSERT, UPDATE, DELETE
   ```

2. **Map status correctly**

   ```typescript
   const statusMap = {
       active: "available",
       draft: "pending"
   };
   ```

3. **Handle errors gracefully**

   ```typescript
   try {
       // operation
   } catch (error: any) {
       toast.error(error.message);
   }
   ```

4. **Validate on both client and server**
   - Client: UX feedback
   - Server: Security

5. **Use environment variables for sensitive data**
   - Never commit `.env.local`
   - Use `NEXT_PUBLIC_` prefix for client-side vars

---

## 📞 **Support & Resources**

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Google Maps API](https://developers.google.com/maps)
- [shadcn/ui](https://ui.shadcn.com)

---

**Last Updated:** 2026-01-11
**Version:** 1.0.0
**Status:** ✅ Development Complete - Ready for Production Setup
