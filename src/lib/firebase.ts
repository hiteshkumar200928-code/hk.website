import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase client
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Get Firestore instance (with databaseId configured in firebaseConfig if present)
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);
