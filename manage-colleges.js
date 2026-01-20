import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const collegeList = document.getElementById("collegeList");

async function loadColleges() {
  collegeList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "colleges"));

  snapshot.forEach((collegeDoc) => {
    const data = collegeDoc.data();

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${data.name}</h3>
      <p><b>Course:</b> ${data.course}</p>
      <p><b>Location:</b> ${data.location}</p>
      <p><b>Fees:</b> ₹${data.fees}</p>
      <p><b>Eligibility:</b> ${data.eligibility}</p>
      <button class="delete-btn">Delete</button>
    `;

    const deleteBtn = card.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", async () => {
      const confirmDelete = confirm("Delete this college?");
      if (confirmDelete) {
        await deleteDoc(doc(db, "colleges", collegeDoc.id));
        alert("College deleted");
        loadColleges();
      }
    });

    collegeList.appendChild(card);
  });
}

loadColleges();


logAction(auth.currentUser.uid, "Admin Deleted College");
