# 🚀 Cloudflare Pages Deployment Guide - Wrangler CLI

## 📋 **ขั้นตอนที่ต้องทำ:**

### **Step 1: เปิด Chrome ด้วย Profile ที่ถูกต้อง** ✅

1. เปิด Chrome
2. ตรวจสอบว่า login ด้วยบัญชี **<Zien.property@gmail.com>**
3. ไปที่: <https://dash.cloudflare.com/>

---

### **Step 2: Login ด้วย Wrangler** 🔐

เปิด Terminal และรันคำสั่ง:

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"

wrangler login
```

**สิ่งที่จะเกิดขึ้น:**

1. Browser จะเปิดหน้า Cloudflare login
2. คลิก "Authorize Wrangler"
3. ตรวจสอบว่าเป็นบัญชี **<Zien.property@gmail.com>**
4. Terminal จะแสดง: ✅ Successfully logged in

**⚠️ สำคัญ:** ให้แน่ใจว่า Chrome login ด้วยบัญชี <Zien.property@gmail.com> ก่อน

---

### **Step 3: Deploy ครั้งแรก** 🚀

```bash
npx wrangler pages deploy .next --project-name=zien-property
```

**คำถามที่อาจถูกถาม:**

```
? Enter the production branch name: 
→ พิมพ์: main

? Create a new project? 
→ พิมพ์: y (yes)
```

**Output ที่คาดหวัง:**

```
✨ Success! Uploaded 145 files (3.2 sec)

✨ Deployment complete! Take a peek over at 
   https://zien-property.pages.dev
```

---

### **Step 4: เพิ่ม Environment Variables** 🔐

1. ไปที่: <https://dash.cloudflare.com/>
2. Workers & Pages → zien-property
3. Settings → Environment variables
4. คลิก "Add variables"

**เพิ่ม variables เหล่านี้:**

```bash
# Production Variables
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...
```

**สำหรับแต่ละตัวแปร:**

- Environment: ✅ Production
- Type: Text
- คลิก "Save"

---

### **Step 5: Redeploy เพื่อใช้ Environment Variables** 🔄

```bash
npx wrangler pages deploy .next --project-name=zien-property
```

---

## 🎯 **คำสั่งที่ใช้บ่อย:**

### Deploy อีกครั้ง (Update)

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"

# Build ใหม่
npm run build

# Deploy
npx wrangler pages deploy .next --project-name=zien-property
```

### ดูสถานะ Deployment

```bash
wrangler pages deployment list --project-name=zien-property
```

### ดู Logs

```bash
wrangler pages deployment tail --project-name=zien-property
```

### Logout (เปลี่ยนบัญชี)

```bash
wrangler logout
```

---

## 📊 **หลัง Deploy แล้ว:**

### ✅ **Site URLs:**

```
Production: https://zien-property.pages.dev
Custom Domain: (add later) https://zienproperty.com
```

### ✅ **ทดสอบ:**

1. เปิด <https://zien-property.pages.dev>
2. ทดสอบ:
   - Home page
   - /properties
   - /admin
   - API: /api/properties

---

## 🔧 **Troubleshooting:**

### ❌ "Not logged in"

**แก้:**

```bash
wrangler logout
wrangler login
# ตรวจสอบว่า Chrome login ด้วย Zien.property@gmail.com
```

### ❌ "Build failed"

**แก้:**

```bash
# ลบ .next และ build ใหม่
rm -rf .next
npm run build
npx wrangler pages deploy .next --project-name=zien-property
```

### ❌ "Environment variables not working"

**แก้:**

1. ตรวจสอบใน Cloudflare Dashboard
2. Redeploy หลังเพิ่ม variables
3. ตรวจสอบว่าใส่ใน "Production" environment

---

## 🌐 **Custom Domain (ถ้าต้องการ):**

### เพิ่ม Domain ของคุณ

1. Cloudflare Dashboard → zien-property
2. Custom domains → Set up a custom domain
3. ใส่: `zienproperty.com`
4. ทำตาม DNS instructions
5. รอ verification (5-10 นาที)

---

## ✨ **พร้อมแล้ว!**

เมื่อทำครบทุกขั้นตอน site ของคุณจะอยู่ที่:

- **<https://zien-property.pages.dev>**
- Auto-deploy เมื่อมี update

**ต่อไปถ้ามี update:**

```bash
npm run build
npx wrangler pages deploy .next --project-name=zien-property
```

---

## 📝 **Summary Checklist:**

- [ ] ✅ Wrangler installed
- [ ] ✅ Login ด้วย <Zien.property@gmail.com>
- [ ] ✅ Deploy สำเร็จ
- [ ] ✅ เพิ่ม Environment Variables
- [ ] ✅ Redeploy
- [ ] ✅ ทดสอบ site
- [ ] (Optional) เพิ่ม Custom Domain

**Good luck! 🚀**
