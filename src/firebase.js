import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyADwFdtP6DCNm2d9jhGP3A8U92cxJPmQpU",
  authDomain: "agriconnect-63f26.firebaseapp.com",
  projectId: "agriconnect-63f26",
  storageBucket: "agriconnect-63f26.firebasestorage.app",
  messagingSenderId: "765021470425",
  appId: "1:765021470425:web:0c625c775ac472459c88c8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
