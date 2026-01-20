import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, updateDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

//  AUTH CHECK
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
});

// LOCATION SELECTION
const cards = document.querySelectorAll(".location-card");

cards.forEach((card) => {
  card.addEventListener("click", async () => {
    const selectedLocation = card.dataset.location;
    const user = auth.currentUser;

    if (!user) return;

    await updateDoc(doc(db, "users", user.uid), {
      location: selectedLocation
    });

    alert(`Location selected: ${selectedLocation}`);
    window.location.href = "college-list.html";
  });
});
