import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDnAVJjnwiYtcP2SLpaIjJkOAsEwtW86gs",
  authDomain: "career-guidance-4f13f.firebaseapp.com",
  projectId: "career-guidance-4f13f",
  storageBucket: "career-guidance-4f13f.firebasestorage.app",
  messagingSenderId: "795071189752",
  appId: "1:795071189752:web:f3a900c97b88305a67a10d"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);




