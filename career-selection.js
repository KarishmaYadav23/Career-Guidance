import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, updateDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// AUTH CHECK
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
});

// CAREER SELECTION
const cards = document.querySelectorAll(".career-card");

cards.forEach((card) => {
  card.addEventListener("click", async () => {
    const selectedCareer = card.dataset.career;
    const user = auth.currentUser;

    if (!user) return;

    await updateDoc(doc(db, "users", user.uid), {
      career: selectedCareer
    });

    alert(`Career selected: ${selectedCareer}`);
    window.location.href = "location-selection.html";
  });
});
logAction(user.uid, "Career Selected");
