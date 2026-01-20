import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const studentList = document.getElementById("studentList");

async function loadStudents() {
  const snapshot = await getDocs(collection(db, "users"));

  snapshot.forEach(async (userDoc) => {
    const user = userDoc.data();

    if (user.role !== "student") return;

    let scoreText = "Not attempted";

    const resultSnap = await getDoc(doc(db, "aptitudeResults", userDoc.id));
    if (resultSnap.exists()) {
      scoreText = `${resultSnap.data().score} / ${resultSnap.data().total}`;
    }

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><b>Email:</b> ${user.email}</p>
      <p><b>Career:</b> ${user.career || "-"}</p>
      <p><b>Location:</b> ${user.location || "-"}</p>
      <p><b>Aptitude Score:</b> ${scoreText}</p>
    `;

    studentList.appendChild(card);
  });
}

loadStudents();
