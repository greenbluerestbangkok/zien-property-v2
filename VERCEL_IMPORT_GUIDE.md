# 🚀 Import to Vercel - Step by Step Guide

## 📋 **ทำตามนี้เลย:**

### **Step 1: Login to Vercel**

1. เปิด browser ไปที่: **<https://vercel.com/new>**
2. เลือกวิธี login:
   - **Continue with GitHub** (แนะนำ)
   - หรือใช้ Email/Google

**⚠️ หมายเหตุ:**

- ถ้าบัญชีเดิม suspended ให้ใช้บัญชีอื่น
- หรือ login ด้วย email อื่น

---

### **Step 2: Import Git Repository**

หลัง login แล้วจะเห็นหน้า "Import Git Repository":

1. คลิก **"Continue with GitHub"** (ถ้ายังไม่ได้เชื่อม)
2. Authorize Vercel to access your GitHub
3. จะเห็นรายการ repositories

---

### **Step 3: Select Repository**

1. หา repository: **SAFETist**
2. คลิก **"Import"**

**ถ้าไม่เจอ repo:**

- คลิก "Adjust GitHub App Permissions"
- เลือก repositories ที่ต้องการให้ Vercel เข้าถึง
- คลิก "Save"

---

### **Step 4: Configure Project**

หน้า configure จะมีฟอร์มให้กรอก:

```
Project Name: zien-property-v2
Framework Preset: Next.js (should auto-detect)
Root Directory: zien-property-v2  ← สำคัญมาก!
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

**⚠️ สำคัญที่สุด:**

- ต้องตั้ง **Root Directory: `zien-property-v2`**
- ไม่งั้น build จะ fail!

---

### **Step 5: Environment Variables**

ก่อนกด Deploy คลิก **"Environment Variables"** แล้วเพิ่ม:

#### **Variable 1: NEXT_PUBLIC_SUPABASE_URL**

```
Name: NEXT_PUBLIC_SUPABASE_URL
Value: https://xxxxx.supabase.co
Environment: Production, Preview, Development (เลือกทั้ง 3)
```

#### **Variable 2: NEXT_PUBLIC_SUPABASE_ANON_KEY**

```
Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx
Environment: Production, Preview, Development
```

#### **Variable 3: SUPABASE_SERVICE_ROLE_KEY**

```
Name: SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx
Environment: Production, Preview, Development
```

#### **Variable 4: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY**

```
Name: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
Value: AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX
Environment: Production, Preview, Development
```

#### **Variable 5: NEXT_PUBLIC_DEV_MODE**

```
Name: NEXT_PUBLIC_DEV_MODE
Value: true
Environment: Production, Preview, Development
```

---

### **Step 6: Deploy!**

1. ตรวจสอบทุกอย่างให้ครบ:
   - ✅ Root Directory: zien-property-v2
   - ✅ Environment Variables: 5 ตัว

2. คลิก **"Deploy"**

3. รอ 2-3 นาที

4. เมื่อเสร็จจะได้ URL:

   ```
   https://zien-property-v2.vercel.app
   ```

---

## 🎯 **Quick Checklist:**

- [ ] Login to Vercel
- [ ] Import GitHub repository (SAFETist)
- [ ] Set Root Directory: `zien-property-v2`
- [ ] Add 5 Environment Variables
- [ ] Click Deploy
- [ ] Wait for build to complete
- [ ] Test site URL

---

## 🔍 **หา Environment Variable Values:**

### **Supabase:**

1. <https://supabase.com/dashboard>
2. เลือกโปรเจค
3. Settings → API
4. Copy:
   - Project URL
   - anon public key
   - service_role key

### **Google Maps:**

1. <https://console.cloud.google.com/apis/credentials>
2. Copy API Key

---

## ⚠️ **ถ้ามีปัญหา:**

### **Problem: Account Suspended**

**Solution:** ใช้บัญชี GitHub อื่น หรือ email อื่น

### **Problem: Build Fails**

**Solution:**

- ตรวจสอบ Root Directory
- ตรวจสอบ Environment Variables
- ดู build logs

### **Problem: Can't find repository**

**Solution:**

- Adjust GitHub App Permissions
- ให้ Vercel เข้าถึง repository

---

## 🎊 **เสร็จแล้ว!**

หลัง deploy สำเร็จ:

- Site จะ live ที่: `https://zien-property-v2.vercel.app`
- Auto-deploy ทุกครั้งที่ push code
- Preview deployments for PRs

---

## 📌 **Important URLs:**

```
Vercel Import: https://vercel.com/new
Your Project: https://vercel.com/YOUR_USERNAME/zien-property-v2
Live Site: https://zien-property-v2.vercel.app
```

---

**เริ่มทำได้เลยครับ! ขอให้ deployment สำเร็จ! 🚀**

---

## 💡 **Pro Tips:**

1. **Auto-deploy:** ทุกครั้งที่ push to `main` branch
2. **Preview:** สร้าง PR จะได้ preview URL
3. **Rollback:** เข้า Deployments → คลิก ... → Rollback
4. **Custom Domain:** Settings → Domains → Add

**Good luck! 🎉**
