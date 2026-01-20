import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* 
   AUTH CHECK
 */
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // Get student preferences
  const userSnap = await getDoc(doc(db, "users", user.uid));
  const userData = userSnap.data();

  if (!userData.career || !userData.location) {
    alert("Please select career and location first");
    window.location.href = "dashboard.html";
    return;
  }

  loadColleges(userData.career, userData.location);
});

/* 
   LOAD COLLEGES
 */
const collegeList = document.getElementById("collegeList");

async function loadColleges(career, location) {
  collegeList.innerHTML = "";

  const q = query(
    collection(db, "colleges"),
    where("course", "==", career),
    where("location", "==", location)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    collegeList.innerHTML = "<p>No colleges found.</p>";
    return;
  }

  snapshot.forEach((docSnap) => {
    const data = docSnap.data();

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${data.name}</h3>
      <p><strong>Course:</strong> ${data.course}</p>
      <p><strong>Location:</strong> ${data.location}</p>
      <p><strong>Fees:</strong> ₹${data.fees}</p>
      <p><strong>Eligibility:</strong> ${data.eligibility}</p>
      <button class="apply-btn">Select College</button>
    `;

    card.querySelector(".apply-btn").addEventListener("click", () => {
      alert(`College selected: ${data.name}`);
      
    });

    collegeList.appendChild(card);
  });
}
