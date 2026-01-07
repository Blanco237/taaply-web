import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, Auth } from "firebase/auth";
import APP_CONSTANTS from "../constants";

const firebaseConfig = {
  apiKey: APP_CONSTANTS.FIREBASE.API_KEY,
  authDomain: APP_CONSTANTS.FIREBASE.AUTH_DOMAIN,
  projectId: APP_CONSTANTS.FIREBASE.PROJECT_ID,
  storageBucket: APP_CONSTANTS.FIREBASE.STORAGE_BUCKET,
  messagingSenderId: APP_CONSTANTS.FIREBASE.MESSAGING_SENDER_ID,
  appId: APP_CONSTANTS.FIREBASE.APP_ID,
};

// Lazy initialization for client-side only
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;

function initializeFirebase() {
  if (typeof window === "undefined") {
    return { app: null, auth: null, googleProvider: null };
  }

  if (!app) {
    // Only initialize if we have a valid API key
    if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "your_api_key") {
      app =
        getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
      auth = getAuth(app);
      googleProvider = new GoogleAuthProvider();
    }
  }

  return { app, auth, googleProvider };
}

export function getFirebaseAuth() {
  const { auth } = initializeFirebase();
  return auth;
}

export function getGoogleProvider() {
  const { googleProvider } = initializeFirebase();
  return googleProvider;
}

export { initializeFirebase };
