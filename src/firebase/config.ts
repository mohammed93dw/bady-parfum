
// IMPORTANT: Your Firebase configuration is loaded from environment variables.
//
// 1. Create a new file in the ROOT of your project called .env.local
//
// 2. Copy the contents of .env.example into .env.local
//
// 3. Find your Firebase project's configuration object in the Firebase Console:
//    Project Settings > General > Your apps > Web app > Firebase SDK snippet > Config
//
// 4. Paste your project's specific values into .env.local
//
// 5. After creating or updating the .env.local file, you MUST restart
//    your development server for the changes to take effect.

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
