import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { logAction } from "./logger.js";
 
//QUESTIONS DATA
const questions = [
  {
    q: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi"
  },
  {
    q: "5 + 3 × 2 = ?",
    options: ["16", "11", "10", "13"],
    answer: "11"
  },
  {
    q: "Which language is used for web development?",
    options: ["Python", "HTML", "Java", "C"],
    answer: "HTML"
  }
];

//AUTH CHECK
let currentUser = null;

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  } else {
    currentUser = user;
    loadQuestions();
  }
});

//  LOAD QUESTIONS
const testForm = document.getElementById("testForm");

function loadQuestions() {
  testForm.innerHTML = "";

  questions.forEach((item, index) => {
    const div = document.createElement("div");
    div.style.marginBottom = "20px";

    div.innerHTML = `
      <p><b>Q${index + 1}. ${item.q}</b></p>
      ${item.options.map(opt => `
        <label>
          <input type="radio" name="q${index}" value="${opt}" required>
          ${opt}
        </label><br>
      `).join("")}
    `;

    testForm.appendChild(div);
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Submit Test";
  submitBtn.style.marginTop = "20px";

  testForm.appendChild(submitBtn);
}

//  SUBMIT TEST
testForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let score = 0;

  questions.forEach((item, index) => {
    const selected = document.querySelector(
      `input[name="q${index}"]:checked`
    );

    if (selected && selected.value === item.answer) {
      score++;
    }
  });

  // Save score to Firestore
  await setDoc(doc(db, "aptitudeResults", currentUser.uid), {
    score: score,
    total: questions.length,
    submittedAt: new Date()
  });

 await logAction(currentUser.uid, "Aptitude Test Submitted");

  window.location.href = "test-result.html";
});
