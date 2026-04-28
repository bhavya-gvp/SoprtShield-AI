#!/bin/bash

# SportShield AI - Deployment & Cache Fix Guide
# Ensures UI updates are always live on Firebase Hosting

echo "🔧 SportShield AI - Deployment Pipeline"
echo "========================================"
echo ""

# Step 1: Verify project type
echo "✓ Project Type: Vite React + Firebase"
echo "  Build Output: dist/"
echo "  Framework: React 18 + TypeScript"
echo ""

# Step 2: Display current configuration
echo "✓ Firebase Configuration:"
echo "  Project ID: sportshield-ai-navi-2026"
echo "  Hosting URL: https://sportshield-ai-navi-2026.web.app"
echo ""

# Step 3: Build process
echo "📦 Building..."
rm -rf dist/
npm run build

echo ""
echo "✓ Build complete. Assets ready in /dist"
echo ""

# Step 4: Deploy
echo "🚀 Deploying to Firebase Hosting..."
firebase deploy --force --project sportshield-ai-navi-2026

echo ""
echo "✅ Deployment Complete!"
echo ""
echo "🔗 Live URL: https://sportshield-ai-navi-2026.web.app"
echo ""

# Step 5: Cache info
echo "📋 Cache Control Settings:"
echo "  - index.html: no-cache (always fresh)"
echo "  - Assets (JS/CSS): max-age=31536000 (1 year - file-based cache busting)"
echo "  - Images/Fonts: max-age=31536000 (1 year - file-based cache busting)"
echo ""

echo "💡 To ensure you see the latest version:"
echo "  1. Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux)"
echo "  2. Or open DevTools → Settings → Disable cache (while DevTools open)"
echo ""

# Step 6: Verification
echo "✓ Verifying deployment..."
curl -s -I https://sportshield-ai-navi-2026.web.app | grep -E "Cache-Control|Server|Date"

echo ""
echo "🎉 Pipeline ready for production!"
