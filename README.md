# 🏠 ZIEN PROPERTY - Admin Panel & Website

> Modern real estate management system built with Next.js 16, Supabase, and Google Maps

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Latest-green)](https://supabase.com/)
[![Status](https://img.shields.io/badge/Status-Development-yellow)](/)

---

## ✨ Features

### 🔐 Admin Panel

- ✅ **Dashboard** - Real-time statistics and overview
- ✅ **Property Management** - Full CRUD operations
- ✅ **Image Upload** - Drag & drop with Supabase Storage
- ✅ **Map Integration** - Google Maps with autocomplete
- ✅ **Lead Management** - Contact form submissions
- ✅ **Advanced Search** - Filter by type, price, location
- ✅ **SEO Optimization** - Meta tags and descriptions

### 🌐 Public Website

- ✅ **Property Listings** - Beautiful, responsive cards
- ✅ **Advanced Search** - Multi-criteria filtering
- ✅ **Property Details** - Full information pages
- ✅ **Image Gallery** - Lightbox with zoom
- ✅ **Contact Forms** - Lead generation
- ✅ **Responsive Design** - Mobile-first approach

### 🚀 Technical Features

- ✅ Server-side rendering (SSR)
- ✅ API routes with validation
- ✅ Real-time database (Supabase)
- ✅ File storage (Supabase Storage)
- ✅ TypeScript for type safety
- ✅ Modern UI (shadcn/ui + Tailwind)
- ✅ Development mode bypass

---

## 🎯 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Google Maps API key (optional)

### Installation

```bash
# 1. Clone repository
cd zien-property-v2

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your keys

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**📖 Detailed Guide:** See [docs/QUICK_START.md](docs/QUICK_START.md)

---

## 📸 Screenshots

### Admin Dashboard

![Admin Dashboard](/.github/screenshots/dashboard.png)

### Property Management

![Property List](/.github/screenshots/properties.png)

### Create Property Form

![Create Form](/.github/screenshots/create-property.png)

### Image Upload

![Image Upload](/.github/screenshots/image-upload.png)

### Map Integration

![Map](/.github/screenshots/map.png)

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5.0 |
| **Database** | Supabase (PostgreSQL) |
| **Storage** | Supabase Storage |
| **Authentication** | Supabase Auth |
| **Maps** | Google Maps API |
| **UI Components** | shadcn/ui |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |
| **Forms** | React Hook Form |
| **Validation** | Zod |
| **Notifications** | Sonner (Toast) |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
zien-property-v2/
├── src/
│   ├── app/
│   │   ├── (admin)/           # Admin routes
│   │   │   └── admin/
│   │   │       ├── page.tsx           # Dashboard
│   │   │       ├── properties/        # Property CRUD
│   │   │       └── leads/             # Lead management
│   │   ├── (public)/          # Public routes
│   │   │   └── properties/
│   │   │       ├── page.tsx           # Property list
│   │   │       └── [slug]/page.tsx    # Property detail
│   │   └── api/               # API routes
│   │       ├── properties/
│   │       │   ├── route.ts           # GET, POST
│   │       │   └── [id]/route.ts      # GET, PUT, DELETE
│   │       └── upload/
│   │           └── route.ts           # Image upload
│   ├── components/
│   │   ├── admin/             # Admin components
│   │   │   ├── ImageUpload.tsx
│   │   │   └── LocationPicker.tsx
│   │   ├── ui/                # shadcn/ui components
│   │   └── ...
│   └── lib/
│       └── supabase/
│           ├── server.ts      # Server client
│           ├── client.ts      # Browser client
│           └── storage.ts     # Storage helpers
├── docs/
│   ├── DEVELOPMENT_SUMMARY.md  # Complete guide
│   ├── TESTING_CHECKLIST.md    # Testing guide
│   ├── QUICK_START.md          # Quick setup
│   ├── IMAGE_UPLOAD.md         # Upload guide
│   └── GOOGLE_MAPS_SETUP.md    # Maps setup
├── supabase/
│   └── storage-setup.sql       # Storage setup
└── public/
    └── images/                 # Static assets
```

---

## 🔑 Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Development (remove in production)
NEXT_PUBLIC_DEV_MODE=true

# Google Maps (optional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...
```

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [QUICK_START.md](docs/QUICK_START.md) | Get started in 5 minutes |
| [DEVELOPMENT_SUMMARY.md](docs/DEVELOPMENT_SUMMARY.md) | Complete development guide |
| [TESTING_CHECKLIST.md](docs/TESTING_CHECKLIST.md) | Testing procedures |
| [IMAGE_UPLOAD.md](docs/IMAGE_UPLOAD.md) | Image upload system |
| [GOOGLE_MAPS_SETUP.md](docs/GOOGLE_MAPS_SETUP.md) | Maps API setup |

---

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Type checking
npm run type-check

# Linting
npm run lint
```

**Full Testing Guide:** [docs/TESTING_CHECKLIST.md](docs/TESTING_CHECKLIST.md)

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables on Vercel

1. Go to Vercel Dashboard
2. Project Settings → Environment Variables
3. Add all variables from `.env.local`
4. Redeploy

**📖 Complete Guide:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

---

## 🔐 Security

- ✅ Row Level Security (RLS) on Supabase
- ✅ Service Role for admin operations
- ✅ Environment variables for secrets
- ✅ Input validation server-side
- ✅ CORS configuration
- ⚠️ Currently using dev mode bypass (remove for production)

---

## 🐛 Known Issues

1. **Dev Mode Active** - Remove `NEXT_PUBLIC_DEV_MODE` for production
2. **Authentication** - Using dev bypass, need to implement Supabase Auth
3. **Map requires API key** - Google Maps won't load without valid key

---

## 🗺️ Roadmap

### Phase 1 (✅ Completed)

- [x] Database schema
- [x] Admin panel CRUD
- [x] Image upload system
- [x] Google Maps integration
- [x] Public website
- [x] Lead management

### Phase 2 (🚧 In Progress)

- [ ] Real authentication
- [ ] Advanced search filters
- [ ] Property comparison
- [ ] Favorite/Wishlist
- [ ] Email notifications

### Phase 3 (📋 Planned)

- [ ] Analytics dashboard
- [ ] Export to PDF
- [ ] Multi-language support
- [ ] Agent management
- [ ] Calendar/appointments
- [ ] Mobile app (React Native)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is proprietary software developed for ZIEN PROPERTY CO., LTD.

---

## 👥 Team

- **Development:** AI Assistant + Development Team
- **Design:** ZIEN PROPERTY Design Team
- **Project Manager:** [Name]

---

## 📞 Support

For questions or issues:

- 📧 Email: <support@zienproperty.com>
- 📱 Phone: +66-XX-XXX-XXXX
- 🌐 Website: <https://zienproperty.com>

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Google Maps](https://developers.google.com/maps) - Maps API
- [Vercel](https://vercel.com/) - Hosting platform

---

<div align="center">

**Built with ❤️ for ZIEN PROPERTY**

[Website](https://zienproperty.com) · [Documentation](docs/) · [Report Bug](issues/)

</div>
