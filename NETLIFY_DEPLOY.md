# 🎉 Netlify Deployment - Almost Done

## ✅ **สถานะปัจจุบัน:**

```
✓ Netlify project created
✓ Site URL: https://zien-property.netlify.app
✓ Admin: https://app.netlify.com/projects/zien-property
✓ NEXT_PUBLIC_DEV_MODE set
```

---

## 🔐 **ตั้ง Environment Variables ที่เหลือ:**

### **วิธีที่ 1: ผ่าน CLI (รวดเร็ว)**

รันคำสั่งเหล่านี้:

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"

# Supabase URL
netlify env:set NEXT_PUBLIC_SUPABASE_URL "https://xxxxx.supabase.co"

# Supabase Anon Key  
netlify env:set NEXT_PUBLIC_SUPABASE_ANON_KEY "eyJhbGc..."

# Supabase Service Role Key
netlify env:set SUPABASE_SERVICE_ROLE_KEY "eyJhbGc..."

# Google Maps API Key
netlify env:set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY "AIzaSy..."
```

---

### **วิธีที่ 2: ผ่าน Dashboard**

1. ไปที่: <https://app.netlify.com/projects/zien-property>
2. คลิก: Site configuration → Environment variables
3. คลิก: "Add a variable"
4. เพิ่มทีละตัว:

```
NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY = eyJhbGc...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = AIza...
```

---

## 🚀 **Deploy!**

หลังตั้ง environment variables แล้ว:

```bash
netlify deploy --prod --build
```

หรือ

```bash
git add .
git commit -m "Add netlify config"
git push origin main
```

จากนั้นไปที่ Netlify Dashboard:

- Deploys → Trigger deploy → Deploy site

---

## 📊 **URLs:**

```
Production: https://zien-property.netlify.app
Admin: /admin  
API: /api/properties
```

---

## ✅ **Checklist:**

- [x] Netlify project created
- [x] NEXT_PUBLIC_DEV_MODE set
- [ ] ตั้ง NEXT_PUBLIC_SUPABASE_URL
- [ ] ตั้ง NEXT_PUBLIC_SUPABASE_ANON_KEY  
- [ ] ตั้ง SUPABASE_SERVICE_ROLE_KEY
- [ ] ตั้ง NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
- [ ] Deploy!

---

**เกือบเสร็จแล้ว! ตั้ง env vars แล้ว deploy ได้เลย! 🎊**
