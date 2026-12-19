// Number of the question being shown (0 = first question)
var current = 0;

// Answers given by the user. null = not answered yet
var userAnswers = [];
for (var i = 0; i < questions.length; i++) {
  userAnswers.push(null);
}

// Fill topic, level and footer
document.getElementById("topic").innerText = quizTopic;
document.getElementById("level").innerText = quizLevel;
document.getElementById("footerTitle").innerText = quizTitle;
document.getElementById("progressBar").max = questions.length;

// Show the current question
function showQuestion() {
  var q = questions[current];

  document.getElementById("qNumber").innerText =
    "Question " + (current + 1) + " of " + questions.length;
  document.getElementById("questionText").innerText = q.q;
  document.getElementById("errorMsg").innerText = "";

  // Make the options (escapeHTML so tags like <h1> are shown as text)
  var html = "";
  for (var i = 0; i < q.options.length; i++) {
    var checked = "";
    if (userAnswers[current] === i) {
      checked = "checked";
    }
    html += "<label class='option'>" +
            "<input type='radio' name='option' " + checked + " onclick='selectOption(" + i + ")'> " +
            escapeHTML(q.options[i]) + "</label>";
  }
  document.getElementById("optionsBox").innerHTML = html;

  // Buttons
  document.getElementById("prevBtn").disabled = (current === 0);
  if (current === questions.length - 1) {
    document.getElementById("nextBtn").innerText = "Submit";
  } else {
    document.getElementById("nextBtn").innerText = "Next";
  }

  updateProgress();
}

// When the user selects (or changes) an option
function selectOption(index) {
  userAnswers[current] = index;
  document.getElementById("errorMsg").innerText = "";
  updateProgress();
}

// Update progress bar and counts
function updateProgress() {
  var done = 0;
  for (var i = 0; i < userAnswers.length; i++) {
    if (userAnswers[i] !== null) {
      done++;
    }
  }
  document.getElementById("doneCount").innerText = done + " of " + questions.length;
  document.getElementById("unansweredCount").innerText = questions.length - done;
  document.getElementById("progressBar").value = done;
}

// Next / Submit button
function nextQuestion() {
  // Check that an option is selected
  if (userAnswers[current] === null) {
    document.getElementById("errorMsg").innerText = "Please select an option first.";
    return;
  }

  if (current === questions.length - 1) {
    submitQuiz();
  } else {
    current++;
    showQuestion();
  }
}

// Previous button
function prevQuestion() {
  if (current > 0) {
    current--;
    showQuestion();
  }
}

// Save answers and go to the result page
function submitQuiz() {
  localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  window.location.href = "result.html";
}

// Start
showQuestion();
