---
description: แผนการพัฒนาเว็บไซต์ ZIEN Property ต่อไป
---

# 🗓️ Development Roadmap - ZIEN Property

## ✅ สิ่งที่ทำเสร็จแล้ว

- [x] Admin Panel (CRUD Properties)
- [x] Database Schema Setup
- [x] API Routes (Properties, Leads)
- [x] Basic Authentication (Dev Mode)
- [x] Property List Page (Admin)
- [x] Dashboard Statistics

---

## 🎯 ขั้นตอนถัดไป (เรียงตามลำดับความสำคัญ)

### **WEEK 1: Core Features**

#### 1️⃣ ทดสอบและแก้ไขหน้า Public

```bash
# ตรวจสอบว่า GET API ทำงาน
curl http://localhost:3000/api/properties

# ทดสอบหน้าเว็บสาธารณะ
open http://localhost:3000/properties
```

**Tasks:**

- [ ] ตรวจสอบ API GET endpoint
- [ ] แก้ไขหน้า Public ให้แสดงข้อมูลจาก API
- [ ] ทดสอบ Property Detail Page

---

#### 2️⃣ ระบบอัพโหลดรูปภาพ (Image Upload)

**Setup Supabase Storage:**

```sql
-- สร้าง bucket ใน Supabase
-- Dashboard → Storage → New Bucket
-- Name: property-images
-- Public: true
```

**Implementation:**

- [ ] สร้าง upload component
- [ ] เชื่อมกับ Supabase Storage
- [ ] แสดงรูป preview
- [ ] Delete รูป
- [ ] Set main image

**Files to modify:**

- `src/app/(admin)/admin/properties/new/page.tsx`
- `src/components/admin/ImageUpload.tsx` (new)
- `src/lib/supabase/storage.ts` (new)

---

#### 3️⃣ Map Integration

**Option A: Google Maps**

```bash
npm install @googlemaps/js-api-loader
```

**Option B: Mapbox** (แนะนำ - Free tier ใหญ่กว่า)

```bash
npm install mapbox-gl
```

**Tasks:**

- [ ] เลือก Map Provider
- [ ] ติดตั้ง library
- [ ] สร้าง Map component
- [ ] Geocoding (address → lat/lng)
- [ ] Address autocomplete

---

### **WEEK 2: Authentication & Security**

#### 4️⃣ ตั้งค่า RLS Policies ใน Supabase

**Required Policies:**

```sql
-- Properties: Public can read available
CREATE POLICY "Public can view available properties"
ON properties FOR SELECT
USING (status = 'available');

-- Properties: Only admin can modify
CREATE POLICY "Admin can manage properties"
ON properties FOR ALL
USING (auth.role() = 'authenticated');

-- Leads: Public can create
CREATE POLICY "Public can submit leads"
ON leads FOR INSERT
WITH CHECK (true);

-- Leads: Only admin can view
CREATE POLICY "Admin can view leads"
ON leads FOR SELECT
USING (auth.role() = 'authenticated');
```

**Tasks:**

- [ ] Enable RLS บน tables ทั้งหมด
- [ ] สร้าง policies ตามด้านบน
- [ ] ทดสอบ access control

---

#### 5️⃣ Authentication จริง

**Tasks:**

- [ ] สร้าง Admin User ใน Supabase Auth
- [ ] เชื่อม Login page กับ Supabase
- [ ] เพิ่ม Logout function
- [ ] ปิด `NEXT_PUBLIC_DEV_MODE`
- [ ] Protected routes middleware

**Files to modify:**

- `src/app/auth/login/page.tsx`
- `src/middleware.ts`
- `.env.local` (remove DEV_MODE)

---

### **WEEK 3: UX Improvements**

#### 6️⃣ Property Detail Page

**Features:**

- [ ] Responsive layout
- [ ] Image gallery with lightbox
- [ ] Property information cards
- [ ] Contact form
- [ ] Share buttons
- [ ] Similar properties
- [ ] Breadcrumb

---

#### 7️⃣ Advanced Search & Filters

**Features:**

- [ ] Price range slider
- [ ] Area filter (district, province)
- [ ] Property type filter
- [ ] Size filter (sq.m., bedrooms)
- [ ] Sort by (price, date, area)
- [ ] Pagination
- [ ] URL parameters for sharing

---

### **WEEK 4: Production Ready**

#### 8️⃣ SEO Optimization

**Tasks:**

- [ ] Dynamic meta tags
- [ ] Open Graph images
- [ ] JSON-LD structured data
- [ ] Sitemap.xml
- [ ] robots.txt
- [ ] Page speed optimization

---

#### 9️⃣ Testing & QA

**Tests:**

- [ ] E2E testing (Playwright)
- [ ] API testing
- [ ] Mobile responsive
- [ ] Cross-browser testing
- [ ] Accessibility (WCAG)

---

#### 🔟 Deployment

**Platform:** Vercel (แนะนำสำหรับ Next.js)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Checklist:**

- [ ] Environment variables
- [ ] Domain configuration
- [ ] SSL certificate
- [ ] Analytics (Google Analytics)
- [ ] Error tracking (Sentry)
- [ ] Monitoring (Vercel Analytics)

---

## 📝 Quick Commands

```bash
# เริ่ม dev server
npm run dev

# Build production
npm run build

# ทดสอบ production build
npm run start

# Type checking
npm run type-check

# Lint code
npm run lint
```

---

## 🔗 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Shadcn UI](https://ui.shadcn.com)
- [Vercel Deployment](https://vercel.com/docs)
