# 🚀 Property Detail Page - Enhanced Features Setup Guide

## ✅ Features Implemented

1. **JSON-LD Schema** - SEO structured data
2. **Share Button** - Social media sharing (Facebook, LINE, Twitter) + Copy link
3. **Wishlist Button** - Save favorite properties to localStorage
4. **Google Maps Integration** - Interactive property location map

---

## 📋 Setup Instructions

### 1. Environment Variables

Add the following to your `.env.local` file:

```env
# Google Maps (Optional - for property location maps)
# Get your API key from: https://console.cloud.google.com/google/maps-apis
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key-here
```

### 2. Google Maps API Key Setup

**Option A: Use Google Maps (Recommended)**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable "Maps JavaScript API"
4. Create credentials → API Key
5. Restrict the API key to your domain(s)
6. Add the key to `.env.local`

**Option B: Skip Maps (Free)**

- If you don't add the API key, the map will show a placeholder
- All other features will work normally

---

## 🎯 How It Works

### Share Button

- **Web Share API**: Uses native share on mobile devices
- **Social Media**: Direct links to Facebook, LINE, X (Twitter)
- **Copy Link**: Clipboard API for easy sharing
- Located: Next to the wishlist button on property detail page

### Wishlist Button

- **LocalStorage**: Saves favorites in browser (no database needed)
- **Persistent**: Stays even after page refresh
- **Visual Feedback**: Heart fills when favorited, with animation
- **Custom Events**: Broadcasts changes to other components

### Google Maps

- **Auto-loading**: Loads Google Maps script only when needed
- **Custom Marker**: Styled with ZIEN brand colors (#11224E)
- **Info Window**: Shows property title and address on click
- **Fallback**: Shows placeholder if no coordinates or API key
- **"Open in Google Maps"**: Direct link to full Google Maps

### JSON-LD Schema

- **SEO Boost**: Rich snippets in search results
- **Schema.org**: RealEstateListing structured data
- **Complete Info**: Includes price, address, features, amenities
- **Google-friendly**: Better visibility in Google Search

---

## 📊 Testing

### Share Button

```
1. Click share button on property detail page
2. Try each platform (Facebook, LINE, Twitter)
3. Test popy link functionality
4. On mobile: Test Web Share API
```

### Wishlist Button

```
1. Click heart icon to add to wishlist
2. Refresh page - should stay favorited
3. Click again to remove
4. Check localStorage: `zien_wishlist` key
```

### Google Maps

```
1. Add GOOGLE_MAPS_API_KEY to .env.local
2. Restart dev server
3. Navigate to property detail page
4. Map should load automatically
5. Click marker to see info window
6. Test "Open in Google Maps" link
```

### JSON-LD Schema

```
1. Open property detail page
2. View page source (Ctrl+U)
3. Search for "application/ld+json"
4. Verify structured data is present
5. Test with: https://search.google.com/test/rich-results
```

---

## 🐛 Troubleshooting

### Maps Not Loading

- ✅ Check API key is added to `.env.local`
- ✅ Verify API key has Maps JavaScript API enabled
- ✅ Check browser console for errors
- ✅ Ensure property has latitude/longitude in database

### Share Not Working

- ✅ Check if browser blocks popups
- ✅ Test on different browsers
- ✅ Mobile: Check Web Share API support

### Wishlist Not Saving

- ✅ Check browser localStorage is enabled
- ✅ Check browser console for errors
- ✅ Try clearing localStorage and retry

---

## 💡 Future Enhancements

**Wishlist Page**

- Create `/wishlist` page to show all saved properties
- Add "Compare Properties" feature

**Share Analytics**

- Track which properties are shared most
- Monitor share platform preferences

**Advanced Maps**

- Nearby amenities markers (schools, hospitals, etc.)
- Traffic layer toggle
- Street View integration

**Share Options**

- WhatsApp share button
- Email share option
- QR code for property

---

## 📁 Files Created

```
src/components/property/
├── ShareButton.tsx       - Social sharing component
├── WishlistButton.tsx    - Favorites/wishlist component
└── PropertyMap.tsx       - Google Maps integration

src/app/(public)/properties/[slug]/page.tsx
└── Enhanced with all 4 features
```

---

## 🎨 Component Usage Examples

### Share Button

```tsx
<ShareButton 
    title="คอนโดหรู ใกล้ BTS" 
    url="/properties/luxury-condo-asoke" 
/>
```

### Wishlist Button

```tsx
<WishlistButton propertyId={property.id} />
```

### Property Map

```tsx
<PropertyMap
    latitude={13.7563}
    longitude={100.5018}
    address="123 ถนนสุขุมวิท"
    propertyTitle="คอนโดหรู"
/>
```

---

**Created:** 2026-01-07  
**Version:** 1.0  
**Status:** ✅ Production Ready
