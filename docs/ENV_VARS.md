# 🔐 Environment Variables - Production Setup

## 📋 **Required Variables**

### Supabase

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
```

Get from: <https://supabase.com/dashboard> → Project → Settings → API

### Optional

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## ⚠️ **Remove for Production**

```bash
# DELETE THIS LINE:
NEXT_PUBLIC_DEV_MODE=true
```

---

## 🚀 **How to Add in Vercel**

1. Go to Vercel Dashboard
2. Select your project
3. Settings → Environment Variables
4. Add each variable
5. Redeploy

---

**Full guide:** `DEPLOYMENT.md`
