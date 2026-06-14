import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBTiGWnjo88o5-JJ81lqdEtCRM5vQL_2Aw",
  authDomain: "my-chatroom-54a11.firebaseapp.com",
  projectId: "my-chatroom-54a11",
  storageBucket: "my-chatroom-54a11.firebasestorage.app",
  messagingSenderId: "238521014855",
  appId: "1:238521014855:web:ea93653ab6e2d77bf9af62",
  measurementId: "G-QKWDJJPSQV"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

/**
 * Sign in anonymously. Returns the user object.
 */
export const signInAnon = () => signInAnonymously(auth);

/**
 * Listen for auth state changes.
 */
export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);
