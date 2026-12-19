
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAvl8KBmKWKbyUDbUNJ6QhE9EttTob9ZqM",
  authDomain: "bahthy-2b085.firebaseapp.com",
  projectId: "bahthy-2b085",
  storageBucket: "bahthy-2b085.firebasestorage.app",
  messagingSenderId: "696576653508",
  appId: "1:696576653508:web:c88b1cf7ac8cf9249d3191",
  measurementId: "G-YG1LSLG072"
};

export const OWNER_UID = "2iITWpzO5UTqNBYKGkyBdeLGtxz2";

export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp
};

export function isOwner(user) {
  return Boolean(user && user.uid === OWNER_UID);
}

export function requireOwner(user) {
  if (!isOwner(user)) {
    throw new Error("غير مصرح لك بالدخول إلى لوحة المالك.");
  }

  return true;
}
