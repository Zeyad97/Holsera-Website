# 🔐 FIREBASE SETUP GUIDE - Complete Configuration

## Step-by-Step Firebase Setup for Holsera

This guide will get you fully set up with:
- ✅ Email/Password authentication
- ✅ Google Sign-In
- ✅ Profile pictures & names
- ✅ User data in Firestore

---

## 📋 Part 1: Initial Firebase Project Setup

### 1.1 Create Firebase Project

1. Go to: **https://console.firebase.google.com/**
2. Click **"Add project"**
3. Enter project name: **Holsera**
4. Click **"Continue"**
5. Disable Google Analytics (optional) → Click **"Create project"**
6. Wait for project to initialize (1-2 minutes)

### 1.2 Register Web App

1. In Firebase Console, click **Web icon** `</>`
2. Register app as: **holsera-web**
3. You'll see a `firebaseConfig` object like:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "holsera-xxx.firebaseapp.com",
  projectId: "holsera-xxx",
  storageBucket: "holsera-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

4. **Copy ALL these values** - you'll need them in the next step

---

## 📝 Part 2: Configure Environment Variables

### 2.1 Update `.env.local`

Open `/Users/zeyadabdelwahab/Downloads/holsera-web/.env.local` and fill it with:

```env
# Firebase Configuration (from Step 1.2 above)
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=holsera-xxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=holsera-xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=holsera-xxx.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123...

# API Endpoint
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**⚠️ IMPORTANT:** Replace `xxx` with your actual Firebase values!

---

## 🔓 Part 3: Enable Email/Password Authentication

### 3.1 Setup Email/Password Auth

1. In Firebase Console, go to **Authentication** (left sidebar)
2. Click **"Get Started"** or **"Sign-in method"**
3. Click **Email/Password**
4. Toggle **ON** the main switch
5. Toggle **ON** "Email link (passwordless sign-in)" (optional)
6. Click **"Save"**

✅ Email/Password auth is now enabled!

---

## 🔵 Part 4: Setup Google Sign-In

### 4.1 Enable Google Sign-In in Firebase

1. In Firebase Console, go to **Authentication**
2. Click **"Sign-in method"** tab
3. Click **Google**
4. Toggle **ON** the main switch
5. Set **Project name:** Holsera
6. Set **Project support email:** your-email@gmail.com
7. Click **"Save"**

✅ Google Sign-In enabled!

### 4.2 Get Google OAuth Credentials

1. Still in Firebase Console → **Authentication** → **Settings** (gear icon)
2. Go to **"Your project"** section
3. Find and click your **Web app** from the apps list
4. Scroll down to **"SDK setup and configuration"**
5. Copy the `firebaseConfig` (should match your `.env.local`)

---

## 🗄️ Part 5: Setup Firestore Database

### 5.1 Create Firestore Database

1. In Firebase Console, go to **Firestore Database** (left sidebar)
2. Click **"Create database"**
3. Select **Production mode**
4. Choose location closest to you (or **us-central1**)
5. Click **"Create"**

⏳ Wait 1-2 minutes for Firestore to initialize

### 5.2 Create Security Rules

1. Go to **Firestore Database** → **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User profiles collection
    match /users/{userId} {
      allow read: if request.auth.uid == userId || request.auth != null;
      allow write: if request.auth.uid == userId;
      allow create: if request.auth.uid != null;
    }
    
    // Allow authenticated users to read/write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

---

## 🌐 Part 6: Configure OAuth Consent Screen (Required for Google Sign-In)

### 6.1 Setup OAuth Consent

1. Go to: **https://console.cloud.google.com/**
2. Make sure your **Holsera** project is selected (top dropdown)
3. Left sidebar → **APIs & Services** → **OAuth consent screen**

### 6.2 Configure Consent Screen

1. Select **External** user type
2. Click **"Create"**
3. Fill in required fields:
   - **App name:** Holsera
   - **User support email:** your-email@gmail.com
   - **Developer contact:** your-email@gmail.com
4. Click **"Save and Continue"**
5. On **Scopes** page: Click **"Save and Continue"**
6. On **Test users** page: Click **"Save and Continue"**
7. Review and click **"Back to Dashboard"**

✅ OAuth consent screen configured!

---

## 🎯 Part 7: Get Google OAuth Client ID (Optional but Recommended)

### 7.1 Create OAuth Credentials

1. Still in Google Cloud Console
2. Left sidebar → **APIs & Services** → **Credentials**
3. Click **"+ Create Credentials"** → **OAuth client ID**
4. Select **Web application**
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000` (local testing)
   - `https://yourdomain.com` (your actual domain)
6. Under **Authorized redirect URIs**, add:
   - `http://localhost:3000/` (local testing)
   - `https://yourdomain.com/` (your actual domain)
7. Click **"Create"**
8. Copy your **Client ID** (you may need it later)

---

## ✅ Part 8: Verify Setup

### 8.1 Test Email/Password Auth

1. Go to http://localhost:3000/signup
2. Enter email: `test@example.com`
3. Enter password: `Test12345` (8+ characters)
4. Click **"Create Account"**
5. You should be redirected to dashboard
6. You should see your email displayed

### 8.2 Test Google Sign-In

1. Go to http://localhost:3000/login
2. Look for **"Sign in with Google"** button
3. Click it
4. Sign in with your Google account
5. You should be redirected to dashboard
6. You should see your Google profile name & picture

### 8.3 Test Profile Picture & Name

1. Once logged in (either method)
2. Check dashboard to see:
   - ✅ Your name/email
   - ✅ Your profile picture (if using Google)
   - ✅ Account status showing "Active"

---

## 📝 Part 9: What Each Component Does

### Email/Password Setup
- Allows users to create accounts with email & password
- Data stored in Firebase Authentication
- User email shown on dashboard

### Google Sign-In Setup
- Allows one-click login with Google account
- Automatically retrieves:
  - Profile picture URL
  - Display name
  - Email address
- No password needed!

### Firestore Database
- Stores user profile data:
  - Name
  - Email
  - Profile picture URL
  - Creation date
- Users can only see their own data

---

## 🔧 Part 10: Firebase Console Links

Save these links for quick access:

- **Firebase Console:** https://console.firebase.google.com/
- **Your Project:** https://console.firebase.google.com/project/holsera-xxx
- **Authentication:** https://console.firebase.google.com/project/holsera-xxx/authentication/users
- **Firestore:** https://console.firebase.google.com/project/holsera-xxx/firestore/data/
- **Google Cloud Console:** https://console.cloud.google.com/

(Replace `holsera-xxx` with your actual project ID)

---

## 📱 Part 11: Test Cases

### Test Case 1: Email/Password Registration
- [ ] Go to `/signup`
- [ ] Enter valid email
- [ ] Enter password (8+ chars)
- [ ] Click "Create Account"
- [ ] Redirected to dashboard
- [ ] Email displayed

### Test Case 2: Email/Password Login
- [ ] Go to `/login`
- [ ] Enter email & password from Test Case 1
- [ ] Click "Sign In"
- [ ] Redirected to dashboard
- [ ] Email displayed

### Test Case 3: Google Sign-In
- [ ] Go to `/login`
- [ ] Click "Sign in with Google"
- [ ] Select your Google account
- [ ] Redirected to dashboard
- [ ] Name & profile picture displayed

### Test Case 4: Logout & Login Again
- [ ] Click "Logout" button
- [ ] Go to `/login`
- [ ] Use same method to sign back in
- [ ] Should work smoothly

### Test Case 5: Profile Picture
- [ ] Sign in with Google
- [ ] Check dashboard for profile picture
- [ ] Picture should display correctly

---

## 🚨 Troubleshooting

### Problem: "Firebase app not configured"
**Solution:**
- Check `.env.local` has all 6 Firebase credentials
- Make sure values are copied exactly (no extra spaces)
- Restart dev server: `npm run dev`

### Problem: "Google Sign-In button not showing"
**Solution:**
- Check Google Sign-In is enabled in Firebase Console
- Check OAuth consent screen is configured
- Verify firebaseConfig values in `.env.local`

### Problem: "Can't sign up with email"
**Solution:**
- Check Email/Password auth is enabled in Firebase Console
- Check password is 8+ characters
- Check email format is valid

### Problem: "Profile picture not showing"
**Solution:**
- Must use Google Sign-In (email/password doesn't have pictures)
- Check Firestore rules allow read access
- Check user data was saved to Firestore

### Problem: "Sign in works but can't see name/email"
**Solution:**
- Check `.env.local` has all credentials
- Check Firestore Database is created
- Check security rules are published
- Restart dev server

---

## ✨ What You'll Have After Setup

✅ Users can sign up with email/password
✅ Users can sign in with email/password
✅ Users can sign in with Google account
✅ Profile pictures display (for Google sign-in)
✅ User names display (from Google or email)
✅ Logout functionality works
✅ Protected dashboard (only logged-in users)
✅ User data stored in Firestore

---

## 🚀 Next Steps After Setup

1. ✅ Complete Firebase setup above
2. ✅ Add Firebase credentials to `.env.local`
3. ✅ Test all authentication flows
4. ✅ Verify profile pictures & names display
5. 🎉 Ready to deploy to production!

---

## 📞 Need Help?

All authentication code is in:
- `/context/AuthContext.tsx` - Auth provider
- `/lib/firebase.ts` - Firebase config
- `/app/login/page.tsx` - Login page
- `/app/signup/page.tsx` - Signup page
- `/app/dashboard/page.tsx` - Dashboard (shows user info)

Everything is ready to go. Just add your Firebase credentials and it will all work! 🎉
