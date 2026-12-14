// ---------- Test settings ----------
const MARKS_PER_QUESTION = 5;
const PASS_MARKS = 40;
const TEST_MINUTES = 30;

// ---------- Questions (20 x 5 = 100 marks) ----------
// answer = index of the correct option (0 to 3)
const questions = [
  {
    q: "Which heading tag defines the most important (largest) heading?",
    options: ["<h6>", "<h1>", "<head>", "<heading>"],
    answer: 1,
    why: "<h1> is the top-level heading. <h6> is the smallest."
  },
  {
    q: "How many levels of heading tags does HTML provide?",
    options: ["3", "4", "6", "10"],
    answer: 2,
    why: "HTML has six heading levels, <h1> to <h6>."
  },
  {
    q: "Which tag shows text in bold and marks it as important?",
    options: ["<strong>", "<small>", "<em>", "<mark>"],
    answer: 0,
    why: "<strong> means strong importance and is shown in bold by default."
  },
  {
    q: "Which tag is used for emphasized text, shown in italics by default?",
    options: ["<i>", "<em>", "<u>", "<del>"],
    answer: 1,
    why: "<em> adds emphasis and browsers show it in italics."
  },
  {
    q: "Which tag highlights text like a marker pen?",
    options: ["<highlight>", "<hl>", "<mark>", "<ins>"],
    answer: 2,
    why: "<mark> highlights text with a yellow background by default."
  },
  {
    q: "Which tag creates an unordered (bulleted) list?",
    options: ["<ul>", "<ol>", "<dl>", "<list>"],
    answer: 0,
    why: "<ul> makes a bulleted list. <ol> makes a numbered one."
  },
  {
    q: "Which tag creates an ordered (numbered) list?",
    options: ["<ul>", "<li>", "<ol>", "<nl>"],
    answer: 2,
    why: "<ol> stands for ordered list."
  },
  {
    q: "Which attribute makes an ordered list begin counting from 5?",
    options: ['start="5"', 'begin="5"', 'value="5"', 'first="5"'],
    answer: 0,
    why: 'Use <ol start="5"> to start numbering at 5.'
  },
  {
    q: "Which tag defines a table row?",
    options: ["<td>", "<th>", "<tr>", "<row>"],
    answer: 2,
    why: "<tr> is a table row. <td> and <th> are cells inside a row."
  },
  {
    q: "Which tag defines a table header cell (bold and centered by default)?",
    options: ["<thead>", "<th>", "<td>", "<caption>"],
    answer: 1,
    why: "<th> is a header cell. <thead> groups header rows."
  },
  {
    q: "Which attribute merges two columns into one cell in a table?",
    options: ["rowspan", "merge", "colspan", "span"],
    answer: 2,
    why: 'colspan="2" makes a cell stretch across two columns.'
  },
  {
    q: "Which tag is used to create an HTML form?",
    options: ["<input>", "<form>", "<fieldset>", "<submit>"],
    answer: 1,
    why: "<form> wraps the controls that collect user input."
  },
  {
    q: 'What does method="get" do when a form is submitted?',
    options: [
      "Hides the data inside the request body",
      "Deletes the data from the server",
      "Sends the data in the URL as a query string",
      "Saves the data in a cookie"
    ],
    answer: 2,
    why: "GET appends the form data to the URL, e.g. page.html?name=Ali."
  },
  {
    q: "What is the purpose of the placeholder attribute?",
    options: [
      "It locks the field so it cannot be edited",
      "It shows a hint inside an empty input field",
      "It makes the field compulsory",
      "It sets the default value that gets submitted"
    ],
    answer: 1,
    why: "The placeholder text disappears as soon as the user types."
  },
  {
    q: "What does the required attribute do?",
    options: [
      "Stops the user from typing in the field",
      "Hides the field on small screens",
      "Fills the field automatically",
      "Stops the form from submitting until the field is filled"
    ],
    answer: 3,
    why: "The browser blocks submission and asks the user to fill the field."
  },
  {
    q: "What does the readonly attribute do on an input field?",
    options: [
      "The value is visible and submitted, but the user cannot change it",
      "The field is hidden from the page",
      "The field is greyed out and not submitted",
      "The field accepts only numbers"
    ],
    answer: 0,
    why: "readonly keeps the value visible and submitted. disabled would stop it being submitted."
  },
  {
    q: 'What does autocomplete="off" tell the browser?',
    options: [
      "Complete the form automatically",
      "Do not suggest previously saved values for this field",
      "Delete the form after submission",
      "Turn off JavaScript for this field"
    ],
    answer: 1,
    why: "The browser will not offer saved suggestions for that input."
  },
  {
    q: "Which input type checks that the text looks like an email address?",
    options: ['type="text"', 'type="mail"', 'type="url"', 'type="email"'],
    answer: 3,
    why: 'type="email" makes the browser check for a valid email format.'
  },
  {
    q: "Which input type lets the user pick only ONE option from a group?",
    options: ['type="checkbox"', 'type="radio"', 'type="range"', 'type="file"'],
    answer: 1,
    why: "Radio buttons that share the same name allow one choice only."
  },
  {
    q: "Which tag adds a drop-down list to a form?",
    options: ["<select>", "<dropdown>", "<textarea>", "<datalist>"],
    answer: 0,
    why: "<select> with <option> items creates a drop-down list."
  }
];

// ---------- Helpers ----------
const form = document.getElementById("testForm");
const startBtn = document.getElementById("startBtn");
const quizArea = document.getElementById("quizArea");
const questionsBox = document.getElementById("questions");
const answeredCount = document.getElementById("answeredCount");
const timerEl = document.getElementById("timer");
const formMessage = document.getElementById("formMessage");
const resultBox = document.getElementById("result");
const reviewBox = document.getElementById("review");
const studentInfo = document.getElementById("studentInfo");

let secondsLeft = TEST_MINUTES * 60;
let timerId = null;
let submitted = false;

// Turn "<h1>" into safe text that the browser shows as code
function esc(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Wrap tag-like text such as <h1> or type="email" in <code> for display
function fmt(text) {
  const safe = esc(text);
  return /&lt;|="/.test(safe) ? "<code>" + safe + "</code>" : safe;
}

// Show today's date in the readonly field
document.getElementById("testDate").value = new Date().toLocaleDateString("en-GB", {
  day: "2-digit", month: "long", year: "numeric"
});

// ---------- Build the questions ----------
function renderQuestions() {
  questionsBox.innerHTML = questions.map((item, i) => {
    const opts = item.options.map((opt, j) => `
      <label class="option">
        <input type="radio" name="q${i}" value="${j}">
        <span>${fmt(opt)}</span>
      </label>`).join("");

    return `
      <div class="question" id="box${i}">
        <fieldset>
          <legend>Q${i + 1}. ${esc(item.q)} <span class="marks">(${MARKS_PER_QUESTION} marks)</span></legend>
          ${opts}
        </fieldset>
      </div>`;
  }).join("");
}

function countAnswered() {
  let n = 0;
  questions.forEach((_, i) => {
    if (form.querySelector(`input[name="q${i}"]:checked`)) n++;
  });
  return n;
}

// ---------- Timer ----------
function updateTimer() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  timerEl.textContent = `${m}:${s}`;
  timerEl.classList.toggle("low", secondsLeft <= 300);
}

function startTimer() {
  updateTimer();
  timerId = setInterval(() => {
    secondsLeft--;
    updateTimer();
    if (secondsLeft <= 0) {
      clearInterval(timerId);
      finishTest(true);
    }
  }, 1000);
}

// ---------- Start ----------
startBtn.addEventListener("click", () => {
  // Check the student details (required, email format) before starting
  const fields = studentInfo.querySelectorAll("input, select");
  for (const field of fields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return;
    }
  }

  // Lock the details so they cannot be changed during the test
  fields.forEach(f => {
    if (f.tagName === "SELECT") f.disabled = true;
    else f.readOnly = true;
  });
  studentInfo.querySelector(".rules").hidden = true;
  startBtn.hidden = true;

  renderQuestions();
  quizArea.hidden = false;
  startTimer();
  quizArea.scrollIntoView({ behavior: "smooth" });
});

// Update the answered counter
questionsBox.addEventListener("change", () => {
  answeredCount.textContent = `Answered: ${countAnswered()} / ${questions.length}`;
  formMessage.hidden = true;
});

// ---------- Submit ----------
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stay on the page and grade in JavaScript

  const unanswered = [];
  questions.forEach((_, i) => {
    const box = document.getElementById("box" + i);
    const done = form.querySelector(`input[name="q${i}"]:checked`);
    box.classList.toggle("missing", !done);
    if (!done) unanswered.push(i + 1);
  });

  if (unanswered.length) {
    formMessage.textContent = "Please answer question " + unanswered.join(", ") + " before submitting.";
    formMessage.hidden = false;
    document.getElementById("box" + (unanswered[0] - 1)).scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  finishTest(false);
});

function finishTest() {
  if (submitted) return;
  submitted = true;
  clearInterval(timerId);

  let correct = 0;
  let reviewHtml = "";

  questions.forEach((item, i) => {
    const picked = form.querySelector(`input[name="q${i}"]:checked`);
    const pickedIndex = picked ? Number(picked.value) : -1;
    const isRight = pickedIndex === item.answer;
    if (isRight) correct++;

    reviewHtml += `
      <div class="review-item ${isRight ? "right" : "wrong"}">
        <p class="q">Q${i + 1}. ${esc(item.q)}</p>
        <p>Your answer: ${pickedIndex >= 0 ? fmt(item.options[pickedIndex]) : "Not answered"}</p>
        ${isRight ? "" : `<p>Correct answer: ${fmt(item.options[item.answer])}</p>`}
        <p>${esc(item.why)}</p>
      </div>`;
  });

  const marks = correct * MARKS_PER_QUESTION;
  const total = questions.length * MARKS_PER_QUESTION;
  const passed = marks >= PASS_MARKS;

  document.getElementById("rName").textContent = document.getElementById("studentName").value;
  document.getElementById("rRoll").textContent = document.getElementById("rollNo").value;
  document.getElementById("rCourse").textContent = document.getElementById("course").value;
  document.getElementById("rCorrect").textContent = `${correct} out of ${questions.length}`;
  document.getElementById("rMarks").textContent = `${marks} / ${total}`;
  document.getElementById("rPercent").textContent = `${Math.round((marks / total) * 100)}%`;
  document.getElementById("rStatus").innerHTML =
    `<span class="${passed ? "pass" : "fail"}">${passed ? "Pass" : "Fail"}</span>`;
  reviewBox.innerHTML = reviewHtml;

  form.hidden = true;
  resultBox.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Result buttons ----------
document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("retakeBtn").addEventListener("click", () => location.reload());
