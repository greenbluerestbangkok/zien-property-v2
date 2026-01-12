# 🚀 Deploy to Vercel - Final Steps

## ✅ **Code พร้อมแล้ว!**

Commit สำเร็จ พร้อม deploy

---

## 📋 **วิธี Deploy (เลือก 1 ใน 2):**

### **Option 1: Import via Vercel Dashboard (แนะนำ)**

#### Step 1: ไปที่ Vercel

```
https://vercel.com/new
```

#### Step 2: Import Project

- คลิก "Add New..." → Project
- เลือก "Import Third-Party Git Repository"
- ใส่ Git URL: `https://github.com/nattagid/SAFETist.git`

**หรือ:**

- Select "Continue with GitHub"
- เลือก repository: nattagid/SAFETist

#### Step 3: Configure Project

```
Project Name: zien-property-v2
Framework Preset: Next.js (auto-detect)
Root Directory: zien-property-v2
Build Command: npm run build
Output Directory: .next (auto)
Install Command: npm install
```

#### Step 4: Environment Variables

เพิ่ม 5 ตัว (สำคัญ!):

```bash
NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY = eyJhbGc...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = AIzaSy...
NEXT_PUBLIC_DEV_MODE = true
```

#### Step 5: Deploy

- คลิก "Deploy"
- รอ 2-3 นาที
- Site จะ live!

---

### **Option 2: Vercel CLI from Local**

ถ้า GitHub ไม่ได้:

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"

# Deploy แบบ manual
vercel --prod --yes

# ถ้าถาม environment variables:
# ให้ใส่แต่ละตัวตามที่ถาม
```

---

## 🎯 **After Deployment:**

### **ทดสอบ Site:**

```
Production URL: https://zien-property-v2.vercel.app
(หรือ URL ที่ Vercel generate ให้)
```

### **ทดสอบหน้าต่างๆ:**

- ✅ Home: /
- ✅ Properties: /properties
- ✅ Admin: /admin
- ✅ API: /api/properties

---

## 🌐 **Custom Domain (ถ้าต้องการ):**

### ใน Vercel Dashboard

1. Project Settings → Domains
2. Add Domain: `zienproperty.com`
3. Configure DNS:

   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```

4. ร pending verification (5-10 นาที)

---

## ✅ **Checklist:**

- [ ] Code commit แล้ว ✅
- [ ] เลือกวิธี deploy
- [ ] Import to Vercel
- [ ] เพิ่ม Environment Variables (5 ตัว)
- [ ] Deploy successful
- [ ] ทดสอบ site
- [ ] (Optional) เพิ่ม custom domain

---

## 🎊 **เกือบเสร็จแล้ว!**

ตอนนี้:

1. ไปที่ <https://vercel.com/new>
2. Import repository (หรือ deploy from git)
3. เพิ่ม environment variables
4. Deploy!

**Site จะออนไลน์ใน 2-3 นาที! 🚀**

---

## 💡 **Tips:**

- **ถ้า GitHub ไม่ได้:** ใช้ Vercel CLI
- **ถ้า Build fail:** ตรวจสอบ environment variables
- **ถ้ามี error:** ดู build logs ใน Vercel Dashboard

---

**พร้อมแล้วครับ! ขอให้ deployment สำเร็จ! 🎉**
