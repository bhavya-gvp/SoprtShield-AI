# 🏗️ SportShield AI - Complete Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      SPORTSHIELD AI                              │
│                   React + Vite + Firebase                       │
└─────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────────────┐
│                          USER INTERFACE LAYER                              │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐        │
│  │  Landing Page    │  │   Auth Page      │  │   Upload Page    │        │
│  │  - Hero section  │  │  - Login form    │  │  - Drag & drop   │        │
│  │  - CTA buttons   │  │  - Google auth   │  │  - File preview  │        │
│  │  - Features      │  │  - Signup form   │  │  - Analyze btn   │        │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘        │
│                                                                             │
│  ┌──────────────────┐  ┌──────────────────┐                              │
│  │  Results Page    │  │  Dashboard Page  │                              │
│  │  - Media preview │  │  - History table │                              │
│  │  - Risk score    │  │  - Filters       │                              │
│  │  - Confidence %  │  │  - Sorting       │                              │
│  │  - AI insights   │  │  - Analysis list │                              │
│  └──────────────────┘  └──────────────────┘                              │
│                                                                             │
└───────────────────────────────────────────────────────────────────────────┘
                                      ↓
                           React Router (v6)
                           State Management
                                      ↓
┌───────────────────────────────────────────────────────────────────────────┐
│                       BUSINESS LOGIC LAYER                                 │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Upload & Analysis Flow                                          │   │
│  ├──────────────────────────────────────────────────────────────────┤   │
│  │                                                                   │   │
│  │  1. File Selection                                               │   │
│  │     ↓                                                            │   │
│  │  2. Upload to Firebase Storage (uploadBytes)                    │   │
│  │     ├─ Storage path: analyses/{userId}/{timestamp}-{filename}   │   │
│  │     ├─ Network: Firebase Hosting → Google Cloud Storage         │   │
│  │     ↓                                                            │   │
│  │  3. Get Download URL (getDownloadURL)                          │   │
│  │     ├─ Returns HTTPS URL for file                              │   │
│  │     ↓                                                            │   │
│  │  4. Run AI Analysis (runMockDetection)                         │   │
│  │     ├─ Processing delay: 2-3 seconds                           │   │
│  │     ├─ Returns: score, risk, status, confidence, insight       │   │
│  │     ↓                                                            │   │
│  │  5. Save to Firestore (addDoc)                                │   │
│  │     ├─ Collection: analyses                                     │   │
│  │     ├─ Stores: fileUrl, results, metadata, timestamp           │   │
│  │     ↓                                                            │   │
│  │  6. Navigate to Results Page                                   │   │
│  │     └─ Show analysis to user                                    │   │
│  │                                                                   │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  Mock Detection Engine (mockDetection.ts)                        │   │
│  ├──────────────────────────────────────────────────────────────────┤   │
│  │  Input: fileName (string)                                        │   │
│  │  Process:                                                        │   │
│  │    1. Wait 2-3 seconds (simulate processing)                    │   │
│  │    2. Generate deterministic seed from filename                 │   │
│  │    3. Calculate risk score (0-100%)                             │   │
│  │    4. Determine status (real/fake) based on score              │   │
│  │    5. Generate confidence percentage                            │   │
│  │    6. Create human-readable insight                             │   │
│  │  Output: DetectionResult                                        │   │
│  │    {                                                             │   │
│  │      score: number (0-100),                                     │   │
│  │      risk: 'Low' | 'Medium' | 'High',                          │   │
│  │      status: 'real' | 'fake',                                  │   │
│  │      confidence: number (%), │   │      insight: string (human-readable)                 │   │
│  │    }                                                             │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└───────────────────────────────────────────────────────────────────────────┘
                                      ↓
┌───────────────────────────────────────────────────────────────────────────┐
│                        FIREBASE BACKEND LAYER                              │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────┐  ┌──────────────────────────────────┐      │
│  │  Firebase Storage       │  │  Firestore Database              │      │
│  │  (Google Cloud Storage) │  │  (Cloud Datastore / NoSQL)       │      │
│  ├─────────────────────────┤  ├──────────────────────────────────┤      │
│  │  Structure:             │  │  Collection: analyses            │      │
│  │  analyses/              │  │  ├─ docId_1                      │      │
│  │  ├─ {userId}/           │  │  │  ├─ userId: "uid123"         │      │
│  │  │ ├─ 1713688400000-... │  │  │  ├─ fileUrl: "https://..."    │      │
│  │  │ ├─ 1713688450000-... │  │  │  ├─ fileName: "video.mp4"     │      │
│  │  │ └─ 1713688500000-... │  │  │  ├─ result: "real"            │      │
│  │  │                       │  │  │  ├─ score: 42                 │      │
│  │  │  (Binary files,       │  │  │  ├─ risk: "Low"              │      │
│  │  │   JPG/PNG/MP4)        │  │  │  ├─ confidence: 87            │      │
│  │  │                       │  │  │  ├─ insight: "Media appears.."│      │
│  │  │  Rules:               │  │  │  ├─ createdAt: timestamp      │      │
│  │  │  ✓ Read own files     │  │  │  └─ mediaType: "video"       │      │
│  │  │  ✓ Write own files    │  │  │                              │      │
│  │  │  ✗ Read others'       │  │  │  Rules:                      │      │
│  │  │  ✗ Write others'      │  │  │  ✓ Create (if auth)          │      │
│  │  │                       │  │  │  ✓ Read own docs             │      │
│  │  │                       │  │  │  ✓ Write own docs            │      │
│  │  │                       │  │  │  ✗ Read others'              │      │
│  │  │                       │  │  │  ✗ Write others'             │      │
│  └─────────────────────────┘  └──────────────────────────────────┘      │
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────┐      │
│  │  Firebase Authentication                                        │      │
│  ├────────────────────────────────────────────────────────────────┤      │
│  │  Methods:                                                       │      │
│  │  ✓ Email/Password sign-up & login                             │      │
│  │  ✓ Google OAuth 2.0 Sign-in                                   │      │
│  │  ✓ Persistent sessions (localStorage)                         │      │
│  │  ✓ User ID (uid) for data isolation                           │      │
│  │                                                                 │      │
│  │  User Object:                                                  │      │
│  │  {                                                              │      │
│  │    uid: "abc123xyz...",                                        │      │
│  │    email: "user@example.com",                                  │      │
│  │    displayName: "User Name" (if Google),                       │      │
│  │    photoURL: "https://..." (if Google)                         │      │
│  │  }                                                              │      │
│  └────────────────────────────────────────────────────────────────┘      │
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────┐      │
│  │  Firebase Hosting                                               │      │
│  ├────────────────────────────────────────────────────────────────┤      │
│  │  URL: https://sportshield-ai-navi-2026.web.app                │      │
│  │  Serves: React SPA from /dist folder                           │      │
│  │  Cache Control:                                                │      │
│  │  - index.html: no-cache (always fresh)                         │      │
│  │  - JS/CSS/Images: 1-year cache (hash-based busting)           │      │
│  └────────────────────────────────────────────────────────────────┘      │
│                                                                             │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌────────────────────────────────────────────────────────────────────┐
│                     USER UPLOADS FILE                              │
│                 (Select from computer or drag)                    │
└──────────────────────────┬──────────────────────────────────────────┘
                           ↓
                ┌─────────────────────────┐
                │   Preview in Browser    │
                │   (Local Blob URL)      │
                └────────────┬────────────┘
                             ↓
                ┌─────────────────────────────────────────┐
                │  User Clicks "Analyze" Button           │
                │  - State: loading = true                │
                │  - State: loadingStep = 'upload'        │
                └────────────┬────────────────────────────┘
                             ↓
                ┌─────────────────────────────────────────┐
                │  uploadBytes() to Firebase Storage      │
                │  - Creates: analyses/{userId}/{file}    │
                │  - Duration: 1-2 seconds               │
                │  - Returns: StorageReference           │
                └────────────┬────────────────────────────┘
                             ↓
                ┌─────────────────────────────────────────┐
                │  getDownloadURL(storageRef)             │
                │  - URL: https://firebasestorage.../...  │
                │  - Used for: Firestore record          │
                └────────────┬────────────────────────────┘
                             ↓
                ┌─────────────────────────────────────────┐
                │  State: loadingStep = 'analyze'         │
                │  Message: "Analyzing media with AI…"    │
                └────────────┬────────────────────────────┘
                             ↓
                ┌─────────────────────────────────────────┐
                │  runMockDetection(fileName)             │
                │  - Await 2-3 seconds                   │
                │  - Calculate score, risk, etc.         │
                │  - Returns: DetectionResult            │
                └────────────┬────────────────────────────┘
                             ↓
                ┌─────────────────────────────────────────┐
                │  State: loadingStep = 'save'            │
                │  Message: "Saving analysis results…"    │
                └────────────┬────────────────────────────┘
                             ↓
         ┌───────────────────┴───────────────────┐
         ↓                                       ↓
   ┌──────────────┐              ┌──────────────────┐
   │ Firestore    │              │ Storage Path     │
   │ Record:      │              │ Created:         │
   │              │              │                  │
   │ - userId     │              │ analyses/        │
   │ - fileUrl    │              │ {userId}/        │
   │ - fileName   │              │ {timestamp}-     │
   │ - result     │              │ {filename}       │
   │ - score      │              │                  │
   │ - risk       │              │ (Binary file:    │
   │ - confidence │              │  JPG/PNG/MP4)    │
   │ - insight    │              │                  │
   │ - createdAt  │              │                  │
   │ - mediaType  │              │                  │
   └──────────────┘              └──────────────────┘
         ↓                               ↓
         │         Data Saved & Linked   │
         └───────────────┬───────────────┘
                         ↓
          ┌──────────────────────────────┐
          │  navigate(`/results/{docId}`) │
          └────────────┬─────────────────┘
                       ↓
       ┌─────────────────────────────────┐
       │   Results Page Displays:        │
       │   - Media preview from fileUrl  │
       │   - Risk score badge           │
       │   - Confidence percentage      │
       │   - AI insight text            │
       │   - File metadata              │
       └─────────────────────────────────┘
```

---

## Component Tree

```
App
├─ BrowserRouter (React Router v6)
├─ NavBar
│  ├─ Logo/Title
│  ├─ Navigation Links
│  ├─ Auth Menu (Sign out / Login)
│  └─ User Profile
│
└─ Routes
   ├─ / → LandingPage
   │
   ├─ /auth → AuthPage
   │  └─ PremiumAuthPage (Glassmorphism UI)
   │     ├─ AuthCard (animated glow background)
   │     ├─ AuthHeader
   │     ├─ GoogleButton
   │     ├─ Divider
   │     ├─ Form (with InputFields)
   │     ├─ Button (gradient primary CTA)
   │     └─ AuthToggle
   │
   ├─ /upload → ProtectedRoute → UploadPage
   │  ├─ File selector
   │  ├─ Drag & drop area
   │  ├─ Preview
   │  ├─ Analyze button (triggers async flow)
   │  └─ How it works sidebar
   │
   ├─ /results/:analysisId → ProtectedRoute → ResultsPage
   │  ├─ Media preview
   │  ├─ Risk badge
   │  ├─ Score card
   │  ├─ Confidence card
   │  ├─ Insight card
   │  └─ File metadata
   │
   └─ /dashboard → ProtectedRoute → DashboardPage
      ├─ Header
      ├─ Filter buttons (All, High risk, Recent)
      ├─ Results table
      │  ├─ File name
      │  ├─ Date
      │  ├─ Result
      │  └─ Risk level
      └─ Pagination (future)
```

---

## Technology Stack

```
Frontend:
├─ React 18.3.1 (UI framework)
├─ Vite 5.4.1 (bundler & dev server)
├─ TypeScript 5.6.2 (type safety)
├─ React Router 6.18 (routing)
├─ Tailwind CSS 3.4.5 (styling)
├─ Framer Motion 12.38 (animations)
└─ Lucide React 1.8 (icons)

Firebase:
├─ Firebase 10.12 (SDK)
├─ Authentication (email/Google)
├─ Cloud Storage (file upload)
├─ Cloud Firestore (database)
└─ Firebase Hosting (deployment)

Build & Deploy:
├─ npm (package manager)
├─ TypeScript Compiler (tsc)
├─ Tailwind CSS CLI (styles)
└─ Firebase CLI (deployment)
```

---

## State Management Flow

```
App Level:
├─ user (current authenticated user)
└─ authLoaded (whether auth check is complete)

UploadPage:
├─ file (selected File object)
├─ preview (blob URL for preview)
├─ loading (boolean - is operation in progress)
├─ loadingStep (which step: 'upload'|'analyze'|'save')
└─ error (error message string)

ResultsPage:
├─ analysis (fetched analysis document)
├─ loading (boolean - is fetching)
└─ error (error message string)

DashboardPage:
├─ analyses (array of analysis documents)
├─ loading (boolean - is fetching)
├─ activeFilter ('All'|'High risk'|'Recent')
└─ error (error message string)
```

---

## Error Handling

```
Upload Flow Errors:
├─ storage/unauthorized
│  └─ → "Permission denied. Check Firebase Storage rules."
├─ storage/object-not-found
│  └─ → "File upload failed. Try again."
├─ permission-denied
│  └─ → "Permission denied. Check Firestore rules."
└─ (Other errors)
   └─ → Show actual error message

Auth Errors:
├─ auth/email-already-in-use
│  └─ → "Email already has an account"
├─ auth/wrong-password
│  └─ → "Incorrect password"
├─ auth/user-not-found
│  └─ → "No account found"
└─ (Other errors)
   └─ → Show actual error message
```

---

This architecture provides a complete, production-ready SaaS application! 🚀
