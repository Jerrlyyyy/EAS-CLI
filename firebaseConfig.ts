// firebaseConfig.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBEzKnKqdEoPwfuprcvD_6Hi4B6OgMh-aY',
  authDomain: 'its411-perez.firebaseapp.com',
  projectId: 'its411-perez',
  storageBucket: 'its411-perez.firebasestorage.app',
  messagingSenderId: '854204658334',
  appId: '1:854204658334:android:095fef3238a090d1b3418f',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
