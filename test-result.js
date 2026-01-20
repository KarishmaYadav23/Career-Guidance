import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const resultCard = document.getElementById("resultCard");

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const snap = await getDoc(doc(db, "aptitudeResults", user.uid));

  if (!snap.exists()) {
    resultCard.innerHTML = "<p>No test result found.</p>";
    return;
  }

  const data = snap.data();

  resultCard.innerHTML = `
    <h2>Test Completed</h2>
    <p><b>Your Score:</b> ${data.score} / ${data.total}</p>
    <br>
    <a href="dashboard.html" class="apply-btn">Back to Dashboard</a>
  `;
});
