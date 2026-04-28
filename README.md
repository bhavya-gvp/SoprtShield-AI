# SportShield AI

SportShield AI is a minimal, premium SaaS-style web app for sports media deepfake detection. It uses React, Tailwind CSS, and Firebase (Authentication, Firestore, Storage, Hosting).

## Features

- User onboarding with email/password and Google sign-in
- Media upload for JPG, PNG, MP4
- Mock AI analysis with score, risk level, and confidence
- Firestore storage for analysis records
- Secure dashboard with filtering
- Firebase-friendly routing configuration

## Setup

1. Copy `.env.example` to `.env` and add your Firebase config values.
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Deploy to Firebase Hosting:

```bash
firebase deploy
```

## Firebase requirements

- Enable Authentication: Email/Password and Google Sign-in
- Create Firestore database in production or test mode
- Enable Firebase Storage with proper rules

## Notes

The AI detection is mocked for demo purposes. You can replace `src/lib/mockDetection.ts` with a real model integration later.
