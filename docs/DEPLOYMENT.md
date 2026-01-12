# 🚀 ZIEN Property - Deployment Guide

## ✅ **Pre-Deployment Checklist**

### 1. Build Test

```bash
✓ Build completed successfully
✓ No TypeScript errors
✓ All routes compiled
✓ Exit code: 0
```

---

## 📋 **Deployment Steps**

### **Option 1: Vercel (แนะนำ)**

#### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Deploy

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"
vercel --prod
```

#### Step 4: Configure Environment Variables

ใน Vercel Dashboard:

1. Project Settings → Environment Variables
2. เพิ่ม variables ทั้งหมด:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Google Maps (Optional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...

# Production Site URL
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

#### Step 5: Redeploy

```bash
vercel --prod
```

---

### **Option 2: Vercel via GitHub**

#### Step 1: Push to GitHub

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"

git init
git add .
git commit -m "Initial deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/zien-property.git
git push -u origin main
```

#### Step 2: Import to Vercel

1. Go to <https://vercel.com/new>  
2. Import your GitHub repository
3. Framework Preset: Next.js
4. Root Directory: `./`
5. Build Command: `npm run build`
6. Output Directory: `.next`

#### Step 3: Configure Environment Variables

(Same as Option 1 Step 4)

#### Step 4: Deploy

Click "Deploy" → Automatic deployment

---

### **Option 3: Other Platforms**

#### Netlify

```bash
npm run build
# Upload .next folder
```

#### Railway

```bash
railway login
railway init
railway up
```

#### DigitalOcean App Platform

```bash
# Connect GitHub repo
# Configure build settings
```

---

## 🔐 **Environment Variables (Production)**

### Required

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

### Optional

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
NEXT_PUBLIC_SITE_URL=
```

### ⚠️ Remove in Production

```bash
# DELETE THIS LINE:
NEXT_PUBLIC_DEV_MODE=true
```

---

## 📊 **Post-Deployment Checklist**

### 1. Verify Routes

- [ ] <https://your-site.com> → Home page loads
- [ ] <https://your-site.com/properties> → Property list
- [ ] <https://your-site.com/admin> → Admin dashboard
- [ ] <https://your-site.com/api/properties> → Returns JSON

### 2. Test Functionality

- [ ] Property list displays
- [ ] Property detail page works  
- [ ] Admin login (if implemented)
- [ ] Image uploads work
- [ ] Map displays (if Google Maps configured)

### 3. Performance Check

- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s

### 4. SEO Check

- [ ] Meta tags present
- [ ] Open Graph images
- [ ] Sitemap accessible
- [ ] robots.txt configured

---

## 🔧 **Troubleshooting**

### Issue: "Module not found"

**Solution:**

```bash
rm -rf node_modules .next
npm install
npm run build
```

### Issue: "Environment variable not found"

**Solution:**

- Check Vercel Dashboard → Environment Variables
- Redeploy after adding variables

### Issue: "Build fails on Vercel"

**Solution:**

```bash
# Test locally first:
npm run build

# Check build logs on Vercel
# Fix errors and redeploy
```

### Issue: "API routes return 404"

**Solution:**

- Verify routes in `src/app/api/`
- Check vercel.json configuration
- Ensure middleware is configured

---

## 🎯 **Quick Deploy Commands**

### First Time Deployment

```bash
cd "/Users/nattagid/Code Project/OKComputer_ZIEN Property Landing Page/zien-property-v2"
vercel --prod
```

### Update Deployment

```bash
# Make changes
git add .
git commit -m "Update features"
git push

# Or manual:
vercel --prod
```

### Rollback

```bash
vercel rollback
```

---

## 📈 **Monitoring**

### Vercel Analytics

```bash
# Enable in Vercel Dashboard:
# Project → Analytics
```

### Error Tracking

```bash
# Vercel Logs:
vercel logs

# Or in Dashboard:
# Project → Deployments → Logs
```

---

## 🌐 **Custom Domain**

### Add Domain to Vercel

1. Vercel Dashboard → Project → Settings → Domains
2. Add domain: `zienproperty.com`
3. Configure DNS:

   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

4. Wait for propagation (5-10 minutes)

---

## ✅ **Deployment Complete!**

Your site is live at:

- Vercel URL: `https://zien-property-v2.vercel.app`
- Custom Domain: `https://your-domain.com` (if configured)

---

## 🎉 **Next Steps**

1. **Set up monitoring**
   - Vercel Analytics
   - Error tracking
   - Performance monitoring

2. **Configure backups**
   - Supabase backups
   - Database snapshots

3. **Set up CI/CD**
   - GitHub Actions
   - Automated testing
   - Auto-deploy on push

4. **Security**
   - Enable Vercel WAF
   - Configure CORS
   - Set up rate limiting

---

## 📞 **Support**

- Vercel Docs: <https://vercel.com/docs>
- Next.js Deployment: <https://nextjs.org/docs/deployment>
- Supabase Production: <https://supabase.com/docs/guides/platform/going-into-prod>

**Happy Deploying! 🚀**
