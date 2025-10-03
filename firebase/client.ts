// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAC44H-PonyMFd5CVsINrGlHxp2YVQPCl4",
  authDomain: "madni-8a0c5.firebaseapp.com",
  projectId: "madni-8a0c5",
  storageBucket: "madni-8a0c5.firebasestorage.app",
  messagingSenderId: "462667506023",
  appId: "1:462667506023:web:6f36688c395063e1444fc2",
  measurementId: "G-MXBKYX0Q0B"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
