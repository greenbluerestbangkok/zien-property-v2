# # Google Maps API Setup Guide

## 🗺️ Getting Google Maps API Key

1. **Go to Google Cloud Console**
   - Visit: <https://console.cloud.google.com/>

2. **Create a new project** (if you don't have one)
   - Click "Select a project" → "New Project"
   - Name: "ZIEN Property"
   - Click "Create"

3. **Enable required APIs**
   Navigate to: APIs & Services → Library

   Enable these APIs:
   - ✅ **Maps JavaScript API**
   - ✅ **Places API**
   - ✅ **Geocoding API**

4. **Create API Key**
   - Go to: APIs & Services → Credentials
   - Click "+ CREATE CREDENTIALS" → "API key"
   - Copy the key

5. **Restrict the API Key** (Recommended)
   - Click on the newly created key
   - Under "Application restrictions":
     - Select "HTTP referrers (web sites)"
     - Add: `localhost:3000/*` and your production domain
   - Under "API restrictions":
     - Select "Restrict key"
     - Choose: Maps JavaScript API, Places API, Geocoding API
   - Click "Save"

6. **Add to `.env.local`**

   ```bash
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

7. **Restart dev server**

   ```bash
   npm run dev
   ```

---

## 💡 Free Tier Limits

- **Maps JavaScript API**: $200 free credit/month
- **Geocoding API**: $200 free credit/month
- **Places API**: $200 free credit/month

**Typical usage for ZIEN Property:**

- Maps load: ~5,000 views/month = ~$35
- Autocomplete: ~1,000 requests/month = ~$17
- Geocoding: ~500 requests/month = ~$2

**Total: ~$54/month** (within free $200 credit)

---

## 🧪 Testing without API Key

For development, you can test the UI first without a real key.
The map won't load, but the form fields will work.

Add this to `.env.local`:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE
```

---

## 🔧 Troubleshooting

### Error: "Google Maps JavaScript API error: InvalidKeyMapError"

- Check if API key is correct
- Verify that Maps JavaScript API is enabled
- Check API key restrictions

### Error: "This page can't load Google Maps correctly"

- Enable billing on Google Cloud Console
- Check that all required APIs are enabled

### Map shows but autocomplete doesn't work

- Enable Places API
- Check API restrictions include Places API
