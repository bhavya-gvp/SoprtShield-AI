# 🔐 Firebase Setup Checklist for SportShield AI

**Project ID:** `sportshield-ai-navi-2026`

## ✅ Complete This Checklist to Enable Full Functionality

### **1. Firebase Authentication** ✅
- [x] Email/Password enabled
- [x] Google Sign-in enabled
- [x] Already working (users can sign in)

---

### **2. Firebase Storage Setup** ⚠️ ACTION REQUIRED

#### **Enable Storage**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select `sportshield-ai-navi-2026`
3. Left menu → **Storage**
4. Click **Get Started**
5. Choose location (default: `us-central1`)
6. Click **Done**

#### **Set Storage Rules**
1. In Storage → **Rules** tab
2. Replace with:
```json
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /analyses/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```
3. Click **Publish**

#### **Why These Rules**
- Users can only upload to their own folder: `/analyses/{userId}/`
- Users can only read/download their own files
- Other users cannot access uploads
- Prevents unauthorized uploads

---

### **3. Firestore Database Setup** ⚠️ ACTION REQUIRED

#### **Enable Firestore**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select `sportshield-ai-navi-2026`
3. Left menu → **Firestore Database**
4. Click **Create database**
5. Choose:
   - Location: `us-central1` (same as Storage)
   - Mode: **Production mode**
6. Click **Create**

#### **Set Firestore Rules**
1. In Firestore → **Rules** tab
2. Replace with:
```json
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /analyses/{docId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```
3. Click **Publish**

#### **Why These Rules**
- Any authenticated user can create analysis record
- Users can only read/write their own analyses
- Ensures data privacy and security
- Prevents unauthorized data modification

#### **Create Collection (Optional - Auto-created on first write)**
The `analyses` collection will be automatically created when the first analysis is saved. You don't need to manually create it.

---

### **4. Verify Firebase Configuration** ✅

Your app already has the correct Firebase config in:
- **File:** `.env`
- **Content:**
```
VITE_FIREBASE_API_KEY=AIzaSyBUMAsos5fW7KK6sDFGL0Uf2-M1BfEzT7s
VITE_FIREBASE_AUTH_DOMAIN=sportshield-ai-navi-2026.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=sportshield-ai-navi-2026
VITE_FIREBASE_STORAGE_BUCKET=sportshield-ai-navi-2026.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=350678375211
VITE_FIREBASE_APP_ID=1:350678375211:web:8bc28109b3e419eb2f036e
```

✅ **No action needed** - already configured

---

### **5. Test the Full Flow** ✅

After completing steps 2-3:

1. **Go to Live App**
   - URL: https://sportshield-ai-navi-2026.web.app

2. **Sign In**
   - Email: your-test@email.com
   - Or use Google Sign-in

3. **Upload Media**
   - Navigate to `/upload`
   - Select an image (JPG/PNG) or video (MP4)
   - Click "Analyze"

4. **Watch Progress**
   - "Uploading media to secure storage…" (1-2 sec)
   - "Analyzing media with AI…" (2-3 sec)
   - "Saving analysis results…" (1 sec)

5. **View Results**
   - See analysis results page
   - Risk score, confidence, insights displayed

6. **Verify Data**
   - Check Firebase Console → Storage
     - See file at: `analyses/[userId]/[timestamp]-[filename]`
   - Check Firebase Console → Firestore
     - See document in `analyses` collection with all data

---

### **6. Expected Data Structure in Firestore**

After successful analysis, you'll see documents like:

```json
{
  "userId": "abc123xyz...",
  "fileUrl": "https://firebasestorage.googleapis.com/v0/b/...",
  "fileName": "sports-video.mp4",
  "result": "real",
  "score": 42,
  "risk": "Low",
  "confidence": 87,
  "insight": "Media appears authentic...",
  "createdAt": "2026-04-21T13:19:42.123Z",
  "mediaType": "video"
}
```

---

### **7. Troubleshooting**

| Issue | Solution |
|-------|----------|
| **"Permission denied" error** | ✓ Check Storage rules are published ✓ Check Firestore rules are published |
| **"Unauthorized" error** | ✓ Sign in with correct user ✓ Storage path matches: `analyses/{userId}/...` |
| **File not uploaded** | ✓ Check file size < 100MB ✓ Check Storage is enabled ✓ Check rules allow `write` |
| **Analysis not saved** | ✓ Check Firestore is enabled ✓ Check rules allow `create` for authenticated users |
| **"Object not found" error** | ✓ Wait for upload to complete before requesting URL ✓ Check Storage bucket name in .env |

---

### **8. Firebase Console Links**

- **Storage:** https://console.firebase.google.com/project/sportshield-ai-navi-2026/storage/rules
- **Firestore:** https://console.firebase.google.com/project/sportshield-ai-navi-2026/firestore/rules
- **Auth:** https://console.firebase.google.com/project/sportshield-ai-navi-2026/authentication/users
- **Project Settings:** https://console.firebase.google.com/project/sportshield-ai-navi-2026/settings/general

---

## 📋 Completion Checklist

- [ ] Storage enabled with correct rules published
- [ ] Firestore enabled with correct rules published
- [ ] Firebase config verified in `.env`
- [ ] Signed in to https://sportshield-ai-navi-2026.web.app
- [ ] Tested upload flow (select file → analyze → view results)
- [ ] Verified file in Storage console
- [ ] Verified document in Firestore console
- [ ] Tested error cases (invalid file, large file, network error)

---

## ✅ All Set!

Once you complete steps 2 & 3, the entire SportShield AI application will be fully functional with:

✅ User Authentication
✅ File Upload to Cloud Storage
✅ Real-time AI Analysis Simulation
✅ Results Storage in Database
✅ Result Display & History
✅ Error Handling

**Live URL:** https://sportshield-ai-navi-2026.web.app

**Happy analyzing!** 🚀
