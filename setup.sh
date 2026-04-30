#!/bin/bash

# Holsera Website - Quick Start Script
# This script sets up your Holsera website for local development

echo "🚀 Starting Holsera Website Setup..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ NPM version: $(npm -v)"
echo ""

# Navigate to project directory
cd "$(dirname "$0")" || exit

echo "📦 Installing dependencies..."
npm install

echo ""
echo "📝 Setting up environment variables..."
echo ""
echo "⚠️  IMPORTANT: You need to add Firebase credentials to .env.local"
echo ""
echo "Steps:"
echo "1. Go to https://console.firebase.google.com/"
echo "2. Create a new project called 'Holsera'"
echo "3. Create a Web app in the project"
echo "4. Copy the firebaseConfig object values"
echo "5. Open .env.local and fill in the Firebase credentials:"
echo ""
echo "   NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here"
echo "   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain_here"
echo "   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here"
echo "   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket_here"
echo "   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here"
echo "   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here"
echo ""
echo "6. Save .env.local"
echo ""
echo "7. Enable Email/Password authentication in Firebase Console"
echo "   → Authentication → Sign-in method → Email/Password → Enable"
echo ""

# Check if .env.local exists and has Firebase config
if [ -f .env.local ]; then
    if grep -q "NEXT_PUBLIC_FIREBASE_API_KEY" .env.local; then
        echo "✅ Firebase credentials found in .env.local"
        echo ""
        echo "🎉 Setup complete! Starting development server..."
        echo ""
        npm run dev
    else
        echo "⚠️  .env.local exists but Firebase credentials are missing."
        echo "Please add them before running the dev server."
        echo ""
        echo "Press Enter to open .env.local in your editor..."
        read -r
        nano .env.local
        npm run dev
    fi
else
    echo "⚠️  .env.local not found. Please add Firebase credentials."
    echo ""
    echo "Reminder: When you have your Firebase credentials ready,"
    echo "update .env.local and run: npm run dev"
fi
