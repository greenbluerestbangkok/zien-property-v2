# 🚀 Quick Start Guide - ZIEN Property Admin

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies (1 min)

```bash
cd zien-property-v2
npm install
```

### Step 2: Environment Variables (2 min)

```bash
# Create .env.local file
cp .env.example .env.local

# Edit with your keys:
nano .env.local
```

**Minimum required:**

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_DEV_MODE=true
```

**Optional (for full features):**

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Step 3: Setup Supabase Storage (1 min)

**Via Dashboard:**

1. Go to <https://supabase.com/dashboard>
2. Storage → New Bucket
3. Name: `property-images`
4. ✅ Public bucket
5. Create

**Or via SQL:**

```bash
# Copy content from:
cat supabase/storage-setup.sql
# Paste in Supabase SQL Editor and run
```

### Step 4: Start Development Server (1 min)

```bash
npm run dev
```

Open: **<http://localhost:3000/admin>**

---

## 🎯 First Property Creation

1. **Navigate:** <http://localhost:3000/admin/properties/new>

2. **Fill Basic Info:**
   - Title: "บ้านตัวอย่าง Modern Style"
   - Type: บ้านเดี่ยว
   - Listing: ขาย
   - Description: "บ้านสวย พร้อมอยู่"
   - Price: 5000000

3. **Add Details:**
   - Bedrooms: 3
   - Bathrooms: 2
   - Area: 150 sq.m.

4. **Location:**
   - Address: "กรุงเทพมหานคร"
   - Province: กรุงเทพมหานคร

5. **Click:** "เผยแพร่"

6. **Verify:** Check <http://localhost:3000/properties>

---

## 📁 **Project Structure**

```
zien-property-v2/
├── src/
│   ├── app/
│   │   ├── (admin)/admin/          # Admin panel
│   │   │   ├── page.tsx            # Dashboard
│   │   │   ├── properties/         # Property CRUD
│   │   │   └── leads/              # Lead management
│   │   ├── (public)/properties/    # Public pages
│   │   └── api/                    # API routes
│   ├── components/
│   │   ├── admin/                  # Admin components
│   │   │   ├── ImageUpload.tsx     # 🆕 Image upload
│   │   │   └── LocationPicker.tsx  # 🆕 Map picker
│   │   └── ui/                     # UI components
│   └── lib/
│       └── supabase/               # Supabase clients
├── docs/
│   ├── DEVELOPMENT_SUMMARY.md      # Complete guide
│   ├── TESTING_CHECKLIST.md        # Testing guide
│   ├── IMAGE_UPLOAD.md             # Image upload guide
│   └── GOOGLE_MAPS_SETUP.md        # Maps setup
└── supabase/
    └── storage-setup.sql           # Storage SQL
```

---

## 🔑 **Key URLs**

| Page | URL | Purpose |
|------|-----|---------|
| **Admin Dashboard** | `/admin` | Overview & stats |
| **Property List** | `/admin/properties` | Manage properties |
| **Create Property** | `/admin/properties/new` | Add new property |
| **Edit Property** | `/admin/properties/[id]/edit` | Edit existing |
| **Leads** | `/admin/leads` | View inquiries |
| **Public** | `/properties` | Public listing |
| **Detail** | `/properties/[slug]` | Property detail |

---

## 💡 **Key Features**

### ✅ Implemented & Working

- [x] Property CRUD (Create, Read, Update, Delete)
- [x] Admin Dashboard with statistics
- [x] Image Upload to Supabase Storage
- [x] Google Maps integration
- [x] Address autocomplete
- [x] Lead management
- [x] Public property listing
- [x] Search & filter
- [x] Responsive design

### 🚧 To Be Implemented

- [ ] Real authentication (currently dev mode)
- [ ] Advanced search filters
- [ ] Property comparison
- [ ] Email notifications
- [ ] Analytics
- [ ] Export to PDF/Excel

---

## 🎨 **Design System**

**Colors:**

```css
Primary:   #11224E (Navy Blue)
Secondary: #C9A86C (Gold)
Success:   Green
Error:     Red
Gray:      Various shades
```

**Typography:**

- Font: Inter (via Google Fonts)
- Headers: Bold, Navy Blue
- Body: Regular, Gray

**Components:**

- UI: shadcn/ui
- Icons: Lucide React
- Toasts: Sonner

---

## 📱 **Browser Support**

Tested on:

- ✅ Chrome (Latest)
- ✅ Safari (Latest)
- ✅ Firefox (Latest)
- ✅ Edge (Latest)

Mobile:

- ✅ iOS Safari
- ✅ Chrome Mobile

---

## 🔧 **Common Commands**

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # TypeScript check

# Database
# (Run in Supabase SQL Editor)
```

---

## 🐛 **Quick Troubleshooting**

### Server won't start

```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

### TypeScript errors

```bash
# Check for type issues
npm run type-check

# Common fix: restart TS server in VSCode
# Cmd+Shift+P → "TypeScript: Restart TS Server"
```

### Map not loading

```bash
# 1. Check API key
echo $NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

# 2. Restart server
npm run dev

# 3. Clear browser cache
# Cmd+Shift+R (Mac) / Ctrl+Shift+R (Windows)
```

### Image upload fails

```sql
-- Check bucket exists
SELECT * FROM storage.buckets WHERE id = 'property-images';

-- Check policies
SELECT * FROM pg_policies WHERE tablename = 'objects';
```

---

## 📚 **Documentation**

| Document | Description |
|----------|-------------|
| `DEVELOPMENT_SUMMARY.md` | Complete development guide |
| `TESTING_CHECKLIST.md` | Testing procedures |
| `IMAGE_UPLOAD.md` | Image upload setup |
| `GOOGLE_MAPS_SETUP.md` | Maps API setup |
| `QUICK_START.md` | This file |

---

## 🎓 **Learning Resources**

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Google Maps API](https://developers.google.com/maps)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## ✨ **Tips**

1. **Always use Admin Client for write operations**
2. **Test in dev mode first** (NEXT_PUBLIC_DEV_MODE=true)
3. **Check browser console** for errors
4. **Use TypeScript** for better DX
5. **Follow the testing checklist** before deploying

---

## 🚀 **Ready for Production?**

Before deploying:

- [ ] All tests pass (see TESTING_CHECKLIST.md)
- [ ] Remove DEV_MODE
- [ ] Set up real authentication
- [ ] Configure production environment variables
- [ ] Set up database backups
- [ ] Configure monitoring
- [ ] Test on staging environment

---

## 📞 **Getting Help**

1. Check documentation in `/docs`
2. Review code comments
3. Check browser console
4. Check server logs
5. Review Supabase dashboard

**Happy Building! 🎉**
