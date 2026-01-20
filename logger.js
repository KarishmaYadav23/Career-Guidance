import { db } from "./firebase-config.js";
import { addDoc, collection, Timestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function logAction(uid, action) {
  await addDoc(collection(db, "logs"), {
    uid: uid,
    action: action,
    time: Timestamp.now()
  });
}
