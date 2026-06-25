import { initializeApp, getApps, deleteApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, setLogLevel } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB_Lay5MCeu0oRjiV-ZnhgdahF1o3NhEFI",
  authDomain: "career-f8449.firebaseapp.com",
  projectId: "career-f8449",
  storageBucket: "career-f8449.firebasestorage.app",
  messagingSenderId: "197385724166",
  appId: "1:197385724166:web:d5549e88576bd65432be87",
  measurementId: "G-4Y2KR6L6QZ"
};

const existing = getApps()[0];
const app =
  existing && existing.options.apiKey === firebaseConfig.apiKey
    ? existing
    : (() => {
        if (existing) deleteApp(existing);
        return initializeApp(firebaseConfig);
      })();

// Must be called before getFirestore to suppress "Database not found" SDK logs
setLogLevel('silent');

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
