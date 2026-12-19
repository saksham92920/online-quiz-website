document.getElementById("topic").innerText = quizTopic;
document.getElementById("level").innerText = quizLevel;
document.getElementById("footerTitle").innerText = quizTitle;

// Get the saved answers
var saved = localStorage.getItem("quizAnswers");

if (saved === null) {
  // Quiz was not taken yet
  document.getElementById("resultBox").innerHTML =
    "<p>You have not taken the quiz yet. Click Quiz in the menu to start.</p>";
} else {
  var userAnswers = JSON.parse(saved);
  var score = 0;
  var unanswered = 0;
  var review = "";

  for (var i = 0; i < questions.length; i++) {
    var q = questions[i];
    var mine = userAnswers[i];

    var yourText = "Not answered";
    if (mine === null) {
      unanswered++;
    } else {
      yourText = q.options[mine];
    }

    var status = "<span class='wrong'>Wrong</span>";
    if (mine === q.answer) {
      score++;
      status = "<span class='right'>Correct</span>";
    }

    review += "<div class='review-item'>" +
              "<p><b>Q" + (i + 1) + ". " + escapeHTML(q.q) + "</b> - " + status + "</p>" +
              "<p>Your answer: " + escapeHTML(yourText) + "</p>" +
              "<p>Correct answer: " + escapeHTML(q.options[q.answer]) + "</p>" +
              "<p><i>Explanation: " + escapeHTML(q.explanation) + "</i></p>" +
              "</div>";
  }

  var percent = (score / questions.length) * 100;
  var wrong = questions.length - score - unanswered;

  document.getElementById("resultBox").innerHTML =
    "<h3>Score: " + score + " out of " + questions.length + " (" + percent + "%)</h3>" +
    "<p>Correct: " + score + " | Wrong: " + wrong + " | Unanswered: " + unanswered + "</p>";

  document.getElementById("reviewBox").innerHTML = review;
}

// Restart: delete old answers
function restartQuiz() {
  localStorage.removeItem("quizAnswers");
}
