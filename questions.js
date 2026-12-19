// Quiz title, topic and difficulty (used by every page)
var quizTitle = "Web Development Basics Quiz";
var quizTopic = "HTML, CSS and JavaScript";
var quizLevel = "Easy";

// 10 questions. "answer" is the index of the correct option (starts from 0)
var questions = [
  {
    q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
    answer: 0,
    explanation: "HTML stands for Hyper Text Markup Language. It is used to build the structure of a web page."
  },
  {
    q: "Which tag creates the largest heading?",
    options: ["<h6>", "<h1>", "<head>", "<heading>"],
    answer: 1,
    explanation: "<h1> is the largest heading and <h6> is the smallest."
  },
  {
    q: "What is CSS used for?",
    options: ["Creating databases", "Styling web pages", "Running servers", "Sending emails"],
    answer: 1,
    explanation: "CSS (Cascading Style Sheets) is used to set colors, fonts, spacing and layout."
  },
  {
    q: "Which tag is used to create a hyperlink?",
    options: ["<link>", "<url>", "<a>", "<href>"],
    answer: 2,
    explanation: "The <a> (anchor) tag creates a link, for example <a href='page.html'>."
  },
  {
    q: "How do you write a single-line comment in JavaScript?",
    options: ["<!-- comment -->", "// comment", "# comment", "** comment"],
    answer: 1,
    explanation: "In JavaScript, // is used for a single-line comment."
  },
  {
    q: "Which CSS property changes the text color?",
    options: ["text-color", "font-color", "color", "background"],
    answer: 2,
    explanation: "The color property changes the text color, for example color: red;"
  },
  {
    q: "Which HTML tag is used to display an image?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: 1,
    explanation: "<img src='photo.jpg'> displays an image on the page."
  },
  {
    q: "Which JavaScript code shows a popup message?",
    options: ["msg('Hello')", "popup('Hello')", "alert('Hello')", "show('Hello')"],
    answer: 2,
    explanation: "The alert() function shows a popup message in the browser."
  },
  {
    q: "Which tag creates a bulleted (unordered) list?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    answer: 1,
    explanation: "<ul> creates an unordered list with bullets, while <ol> creates a numbered list."
  },
  {
    q: "Which CSS selector selects the element with id=\"main\"?",
    options: [".main", "*main", "#main", "main#"],
    answer: 2,
    explanation: "# is used for an id (#main) and . is used for a class (.main)."
  }
];

// Converts special characters so text like <h1> is shown as text, not treated as HTML
function escapeHTML(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
