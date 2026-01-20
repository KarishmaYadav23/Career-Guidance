import { db } from "./firebase-config.js";
import {
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("questionForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  await addDoc(collection(db, "aptitudeQuestions"), {
    question: form.question.value,
    optionA: form.a.value,
    optionB: form.b.value,
    optionC: form.c.value,
    optionD: form.d.value,
    correct: form.correct.value
  });

  alert("Question added successfully");
  form.reset();
});
