# 🚀 Quick Deploy Guide - SportShield AI

## **Single Command Deploy**
```bash
npm run build && firebase deploy --force --project sportshield-ai-navi-2026
```

## **Manual Steps**
```bash
# 1. Clean build
rm -rf dist/ && npm run build

# 2. Deploy
firebase deploy --force --project sportshield-ai-navi-2026

# 3. Verify
curl -I https://sportshield-ai-navi-2026.web.app
```

## **What's Fixed**

| Issue | Solution |
|-------|----------|
| Old UI still showing | ✅ Cache headers set: index.html = no-cache |
| Stale assets | ✅ Hash-based cache busting (Vite automatic) |
| Wrong build folder | ✅ firebase.json public = "dist" |
| SPA routing broken | ✅ Rewrites all routes to /index.html |

## **Live URL**
👉 https://sportshield-ai-navi-2026.web.app

## **Hard Refresh Browser**
If you still see old UI locally:
- **Mac:** `Cmd + Shift + R`
- **Windows/Linux:** `Ctrl + Shift + R`

## **How It Works**
1. You change UI code
2. Run: `npm run build`
3. Vite creates new JS/CSS with new hashes
4. Firebase deploys new files
5. Users' browsers fetch new `index.html` (no-cache)
6. New `index.html` references new asset hashes
7. New assets load automatically
8. ✅ **Update live in seconds!**

## **Files Changed**
- ✓ `firebase.json` - Added cache control headers
- ✓ Verified `dist/` is correct Vite output
- ✓ Created `DEPLOYMENT.md` for detailed guide
- ✓ Created `deploy.sh` for automated deployment

---

**Status:** ✅ **Production Ready**
