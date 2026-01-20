import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// login
import { logAction } from "./logger.js";


// STUDENT SIGNUP LOGIC


const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = signupForm["name"].value;
    const email = signupForm["email"].value;
    const password = signupForm["password"].value;

    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      logAction(userCred.user.uid,"Student Signed Up");

      await setDoc(doc(db, "users", userCred.user.uid), {
        name,
        email,
        role: "student"
      });

      alert("Signup successful");
      window.location.href = "login.html";

    } catch (error) {
      alert(error.message);
    }
  });
}

// LOGIN LOGIC (STUDENT + ADMIN)


const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = loginForm["email"].value;
    const password = loginForm["password"].value;

    try {
      const userCred = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
     logAction(userCred.user.uid,"User Logged In");
      const userDoc = await getDoc(doc(db, "users", userCred.user.uid));

      if (!userDoc.exists()) {
        alert("User data not found");
        return;
      }

      const role = userDoc.data().role;

      if (role === "student") {
        window.location.href = "dashboard.html";
      } else if (role === "admin") {
        window.location.href = "admin-dashboard.html";
      } else {
        alert("Invalid role");
      }

    } catch (error) {
      alert(error.message);
    }
  });
}
