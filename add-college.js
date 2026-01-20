import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const collegeForm = document.getElementById("collegeForm");

/* ADMIN AUTH CHECK */
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "admin-login.html";
  }
});

/* ADD COLLEGE */
collegeForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const collegeData = {
    name: collegeForm.name.value,
    course: collegeForm.course.value,
    location: collegeForm.location.value,
    fees: collegeForm.fees.value,
    eligibility: collegeForm.eligibility.value,
    createdAt: new Date()
  };

  try {
    await addDoc(collection(db, "colleges"), collegeData);
    alert("College added successfully");
    collegeForm.reset();
  } catch (error) {
    alert(error.message);
  }
});

logAction(auth.currentUser.uid, "Admin Added College");

