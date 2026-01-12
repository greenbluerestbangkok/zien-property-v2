# 🚀 Quick Deploy Script

#!/bin/bash

echo "🚀 ZIEN Property - Quick Deploy"
echo "================================"

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm i -g vercel
fi

# Navigate to project directory
cd "$(dirname "$0")"

# Build test
echo "📦 Testing build..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Fix errors before deploying."
    exit 1
fi

echo "✅ Build successful!"

# Deploy
echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✨ Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "1. Configure environment variables in Vercel Dashboard"
echo "2. Verify your site at the provided URL"
echo "3. Set up custom domain (optional)"
echo ""
echo "📖 Full guide: docs/DEPLOYMENT.md"
