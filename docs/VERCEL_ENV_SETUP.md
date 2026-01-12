# 🚀 Vercel Deployment - Environment Variables Setup

## ⚠️ **ปัญหา: Build Failed**

```
Error: supabaseUrl is required.
```

**สาเหตุ:** ยังไม่ได้ตั้ง Environment Variables ใน Vercel

---

## ✅ **วิธีแก้:**

### **Step 1: ไปที่ Vercel Dashboard**

1. เปิด <https://vercel.com/dashboard>
2. คลิกที่โปรเจค: **zien-property-v2**
3. ไปที่ Settings → Environment Variables

---

### **Step 2: เพิ่ม Environment Variables**

คลิก "Add New" แล้วเพิ่มทีละตัว:

#### **1. NEXT_PUBLIC_SUPABASE_URL**

```
Key: NEXT_PUBLIC_SUPABASE_URL
Value: https://xxxxx.supabase.co
Environment: Production, Preview, Development (เลือกทั้ง 3)
```

#### **2. NEXT_PUBLIC_SUPABASE_ANON_KEY**

```
Key: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGc...
Environment: Production, Preview, Development
```

#### **3. SUPABASE_SERVICE_ROLE_KEY**

```
Key: SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGc...
Environment: Production, Preview, Development
```

#### **4. NEXT_PUBLIC_GOOGLE_MAPS_API_KEY** (Optional)

```
Key: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
Value: AIzaSy...
Environment: Production, Preview, Development
```

#### **5. NEXT_PUBLIC_DEV_MODE**

```
Key: NEXT_PUBLIC_DEV_MODE
Value: true
Environment: Production, Preview, Development
```

---

### **Step 3: Redeploy**

หลังเพิ่ม variables แล้ว:

```bash
vercel --prod --yes
```

หรือใน Vercel Dashboard:

- Deployments → คลิก ... → Redeploy

---

## 📝 **Environment Variables Checklist:**

- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY  
- [ ] SUPABASE_SERVICE_ROLE_KEY
- [ ] NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
- [ ] NEXT_PUBLIC_DEV_MODE

---

## 🎯 **หา Values จากไหน:**

### **Supabase:**

1. ไปที่ <https://supabase.com/dashboard>
2. เลือกโปรเจค
3. Settings → API
4. คัดลอก:
   - Project URL → NEXT_PUBLIC_SUPABASE_URL
   - anon/public → NEXT_PUBLIC_SUPABASE_ANON_KEY
   - service_role → SUPABASE_SERVICE_ROLE_KEY

### **Google Maps:**

1. ไปที่ <https://console.cloud.google.com/apis/credentials>
2. คัดลอก API key

---

## 🔄 **After Setup:**

1. ✅ เพิ่ม variables ทั้ง 5 ตัว
2. ✅ ตั้งให้ทั้ง 3 environments
3. ✅ Redeploy
4. ✅ รอ build สำเร็จ (~2-3 นาที)
5. ✅ เปิด site URL

---

**Site จะ live ที่:**

```
https://zien-property-v2.vercel.app
```

หรือ custom domain ที่คุณตั้ง

---

**📖 Full guide:** `docs/DEPLOYMENT.md`
