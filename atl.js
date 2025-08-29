const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "HyperText Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinking Text Markup", correct: false }
    ]
  },
  {
    question: "Which element is used to create a numbered list?",
    answers: [
      { text: "<ol>", correct: true },
      { text: "<ul>", correct: false },
      { text: "<li>", correct: false },
      { text: "<dl>", correct: false }
    ]
  },
  {
    question: "Which input type hides entered characters (for passwords)?",
    answers: [
      { text: "text", correct: false },
      { text: "password", correct: true },
      { text: "secret", correct: false },
      { text: "hidden", correct: false }
    ]
  },
  {
    question: "Which tag is used to embed a video in HTML5?",
    answers: [
      { text: "<media>", correct: false },
      { text: "<video>", correct: true },
      { text: "<embed>", correct: false },
      { text: "<movie>", correct: false }
    ]
  },
  {
    question: "Which tag is used to define a table row?",
    answers: [
      { text: "<td>", correct: false },
      { text: "<tr>", correct: true },
      { text: "<th>", correct: false },
      { text: "<row>", correct: false }
    ]
  },
   {
    question: "Which element is used to put code or a code snippet inline?",
    answers: [
      { text: "<code>", correct: true },
      { text: "<pre>", correct: false },
      { text: "<samp>", correct: false },
      { text: "<kbd>", correct: false }
    ]
  },
   {
    question: "Which attribute on <form> changes how data is sent to the server?",
    answers: [
      { text: "action", correct: false },
      { text: "method", correct: true },
      { text: "enctype", correct: false },
      { text: "target", correct: false }
    ]
  },
   {
    question: "Which attribute allows video or audio to start automatically?",
    answers: [
      { text: "autoplay", correct: true },
      { text: "loop", correct: false },
      { text: "controls", correct: false },
      { text: "play", correct: false }
    ]
  },
  {
    question: "What is the correct order of HTML document structure?",
    answers: [
      { text: "<html><head><title><body>", correct: true },
      { text: "<head><title><html><body>", correct: false },
      { text: "<html><body><head><title>", correct: false },
      { text: "<body><head><html><title>", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Colorful Style Sheets", correct: false },
      { text: "Creative Style System", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Styled Syntax", correct: false }
    ]
  },
   {
    question: "Which element defines a description list?",
    answers: [
      { text: "<dl>", correct: true },
      { text: "<ol>", correct: false },
      { text: "<ul>", correct: false },
      { text: "<dd>", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "Which input type is used to select a color?",
    answers: [
      { text: "picker", correct: false },
      { text: "color", correct: true },
      { text: "hex", correct: false },
      { text: "palette", correct: false }
    ]
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    answers: [
      { text: "Charles Dickens", correct: false },
      { text: "William Shakespeare", correct: true },
      { text: "Jane Austen", correct: false },
      { text: "Mark Twain", correct: false }
    ]
  },
   {
    question: "Which symbol is used to select an ID in CSS?",
    answers: [
      { text: ".", correct: false },
      { text: "#", correct: true },
      { text: "*", correct: false },
      { text: "&", correct: false }
    ]
  },
   {
    question: "Which property is used to align text to the center?",
    answers: [
      { text: "align", correct: false },
      { text: "text-align", correct: true },
      { text: "font-align", correct: false },
      { text: "position", correct: false }
    ]
  },
   {
    question: "What is the capital city of Canada?",
    answers: [
      { text: "Toronto", correct: false },
      { text: "Vancouver", correct: false },
      { text: "Ottawa", correct: true },
      { text: "Montreal", correct: false }
    ]
  },
   {
    question: "What does the 'colspan' attribute in <td> or <th> do?",
    answers: [
      { text: "Merges cells vertically", correct: false },
      { text: "Merges cells horizontally", correct: true },
      { text: "Adds border spacing", correct: false },
      { text: "Changes column width", correct: false }
    ]
  },
  {
    question: "Which element is recommended for marking up navigation links?",
    answers: [
      { text: "<nav>", correct: true },
      { text: "<menu>", correct: false },
      { text: "<aside>", correct: false },
      { text: "<header>", correct: false }
    ]
  },
   {
    question: "What is the antonym of 'ancient'?",
    answers: [
      { text: "Old", correct: false },
      { text: "Modern", correct: true },
      { text: "Historic", correct: false },
      { text: "Classic", correct: false }
    ]
  },
  {
    question: "Which attribute defines an image map for clickable areas inside an image?",
    answers: [
      { text: "map", correct: false },
      { text: "usemap", correct: true },
      { text: "imagemap", correct: false },
      { text: "area", correct: false }
    ]
  },
   {
    question: "Which element is used for scalable vector graphics in HTML?",
    answers: [
      { text: "<svg>", correct: true },
      { text: "<canvas>", correct: false },
      { text: "<vector>", correct: false },
      { text: "<graphics>", correct: false }
    ]
  },
  {
    question: "Which property makes text bold?",
    answers: [
      { text: "font-style", correct: false },
      { text: "font-weight", correct: true },
      { text: "text-bold", correct: false },
      { text: "style", correct: false }
    ]
  },
  {
    question: "Which attribute forces a new tab to open when clicking a link?",
    answers: [
      { text: "newtab", correct: false },
      { text: "target=\"_blank\"", correct: true },
      { text: "rel=\"external\"", correct: false },
      { text: "open", correct: false }
    ]
  },
  {
    question: "What is the synonym of 'benevolent'?",
    answers: [
      { text: "Kind", correct: true },
      { text: "Cruel", correct: false },
      { text: "Harsh", correct: false },
      { text: "Angry", correct: false }
    ]
  },
  {
    question: "Which HTML attribute is required for form controls to be included in form submission?",
    answers: [
      { text: "id", correct: false },
      { text: "name", correct: true },
      { text: "value", correct: false },
      { text: "class", correct: false }
    ]
  },
  {
    question: "Which figure of speech is used in: 'The stars danced in the sky'?",
    answers: [
      { text: "Metaphor", correct: false },
      { text: "Personification", correct: true },
      { text: "Hyperbole", correct: false },
      { text: "Simile", correct: false }
    ]
  },
  {
  question: "Which continent is the largest by land area?",
  answers: [
    { text: "Africa", correct: false },
    { text: "Asia", correct: true },
    { text: "North America", correct: false },
    { text: "Europe", correct: false }
  ]
},
  {
    question: "Identify the noun in the following sentence: 'The happy children played in the park.'",
    answers: [
      { text: "happy", correct: false },
      { text: "children", correct: true },
      { text: "played", correct: false },
      { text: "in", correct: false }
    ]
  },
  {
    question: "What does the CSS 'box-sizing: border-box' property do?",
    answers: [
      { text: "Includes padding and border in elements total width/height", correct: true },
      { text: "Excludes margin from calculations", correct: false },
      { text: "Makes the border visible", correct: false },
      { text: "Centers the box horizontally", correct: false }
    ]
  },

   {
    question: "Which HTML attribute makes an input field required and prevents form submission if empty?",
    answers: [
      { text: "validate", correct: false },
      { text: "mandatory", correct: false },
      { text: "required", correct: true },
      { text: "must-fill", correct: false }
    ]
  },
   {
    question: "Which word is spelled correctly?",
    answers: [
      { text: "defiantly", correct: false },
      { text: "definetly", correct: false },
      { text: "definitely", correct: true },
      { text: "definately", correct: false }
    ]
  },
  {
    question: "The <div> element is a block-level element by default?",
    answers: [
      { text: "False", correct: false },
      { text: "True", correct: true },
      { text: "Sometimes", correct: false },
      { text: "Only in HTML5", correct: false }
    ]
  },
  {
    question: "Who is the author of the novel To Kill a Mockingbird?",
    answers: [
      { text: "J.K. Rowling", correct: false },
      { text: "Harper Lee", correct: true },
      { text: "Charles Dickens", correct: false },
      { text: "F. Scott Fitzgerald", correct: false }
    ]
  },
  {
    question: "Solve: 15 ÷ 3 + 2",
    answers: [
      { text: "3", correct: false },
      { text: "5", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },
  {
    question: "Which property changes the background color?",
    answers: [
      { text: "color", correct: false },
      { text: "background-color", correct: true },
      { text: "bg", correct: false },
      { text: "fill", correct: false }
    ]
  },
   {
    question: "Which property changes the shape of the mouse pointer?",
    answers: [
      { text: "pointer", correct: false },
      { text: "cursor", correct: true },
      { text: "mouse", correct: false },
      { text: "icon", correct: false }
    ]
  },
   {
    question: "What is 25% of 200?",
    answers: [
      { text: "25", correct: false },
      { text: "40", correct: false },
      { text: "50", correct: true },
      { text: "100", correct: false }
    ]
  },
   {
    question: "What is the literary term for a story that uses animals as characters to teach a moral lesson?",
    answers: [
      { text: "Epic", correct: false },
      { text: "Fable", correct: true },
      { text: "Sonnet", correct: false },
      { text: "Tragedy", correct: false }
    ]
  },
   {
    question: "Simplify the fraction 100/200.",
    answers: [
      { text: "1/4", correct: false },
      { text: "1/2", correct: true },
      { text: "1/3", correct: false },
      { text: "2/5", correct: false }
    ]
  },
   {
    question: "What is the correct HTML tag for inserting a line break?",
    answers: [
      { text: "<break>", correct: false },
      { text: "<lb>", correct: false },
      { text: "<newline>", correct: false },
      { text: "<br>", correct: true }
    ]
  },
  {
    question: "Which of the following words is a synonym for 'courageous'?",
    answers: [
      { text: "Timid", correct: false },
      { text: "Brave", correct: true },
      { text: "Fearful", correct: false },
      { text: "Shy", correct: false }
    ]
  },
  {
    question: "Convert the fraction 1/2 to a decimal.",
    answers: [
      { text: "0.1", correct: false },
      { text: "0.25", correct: false },
      { text: "0.5", correct: true },
      { text: "0.75", correct: false }
    ]
  },
   {
    question: "What is the main conflict in the classic fairy tale 'Cinderella'?",
    answers: [
      { text: "A dragon is terrorizing the village.", correct: false },
      { text: "Cinderella is mistreated by her stepfamily and seeks a better life.", correct: true },
      { text: "She needs to find a hidden treasure.", correct: false },
      { text: "A curse has put a princess to sleep.", correct: false }
    ]
  },
  {
    question: "Sarah has 24 cookies. She wants to share them equally with her two friends. How many cookies will each person get?",
    answers: [
      { text: "6", correct: false },
      { text: "8", correct: true },
      { text: "10", correct: false },
      { text: "12", correct: false }
    ]
  },
   {
    question: "What is the perimeter of a square with a side length of 5 cm?",
    answers: [
      { text: "10 cm", correct: false },
      { text: "15 cm", correct: false },
      { text: "20 cm", correct: true },
      { text: "25 cm", correct: false }
    ]
  },
  {
    question: "Is the plural form of 'mouse' 'mouses'?",
    answers: [
      { text: "True", correct: false },
      { text: "False", correct: true }
    ]
  },
   {
    question: "What is the largest ocean in the world?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false }
    ]
  },
  {
    question: "If x + 5 = 12, what is the value of x?",
    answers: [
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
      { text: "5", correct: false }
    ]
  },
   {
    question: "Which gas do humans exhale during respiration?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Helium", correct: false }
    ]
  }
  ];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const quizContainer = document.querySelector(".quiz");
const submitButton = document.getElementById("submit-btn"); 

let currentQuestionIndex = 0;
let selectedAnswers = Array(questions.length).fill(null);

function showQuestion(index) {
  resetState();

  let currentQuestion = questions[index];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.answers.forEach((answer, i) => {
    const button = document.createElement("button");
    button.classList.add("btn");
    button.style.display = "block";
    button.style.width = "100%";
    button.style.textAlign = "left";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `question-${index}`;
    radio.value = i;
    radio.checked = selectedAnswers[index] === i;
    radio.style.marginRight = "10px";
    radio.style.pointerEvents = "none";

    button.appendChild(radio);
    button.append(answer.text);

    // Apply highlight if already selected
    if (selectedAnswers[index] === i) {
      button.style.backgroundColor = "#cce5ff"; // light blue
    }

    // Click handler
    button.addEventListener("click", () => {
      selectedAnswers[index] = i;

      // Uncheck all radios and reset colors
      document.querySelectorAll(`input[name="question-${index}"]`).forEach(r => {
        r.checked = false;
        r.parentElement.style.backgroundColor = ""; // reset
      });

      // Check this one and highlight
      radio.checked = true;
      button.style.backgroundColor = "#cce5ff";
    });

    answerButtons.appendChild(button);
  });

  prevButton.style.display = index === 0 ? "none" : "inline-block";
  nextButton.style.display = index < questions.length - 1 ? "inline-block" : "none";
  submitButton.style.display = index === questions.length - 1 ? "inline-block" : "none";
}

function resetState() {
  answerButtons.innerHTML = "";
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion(currentQuestionIndex);
  }
});

prevButton.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion(currentQuestionIndex);
  }
});
submitButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerDisplay.style.display="none";
  warningDisplay.textContent = "";
  let score = 0;
  questions.forEach((q, qIndex) => {
    const selectedIndex = selectedAnswers[qIndex];
    if (selectedIndex !== null && q.answers[selectedIndex].correct) {
      score++;
    }
  });

  // Each question is worth 2 points (out of 100 for 50 questions)
  let percentage = (score / questions.length) * 100;

  quizContainer.innerHTML = `
    <h2>Quiz Completed</h2>
    <p>You scored <strong>${score}</strong> out of <strong>${questions.length}</strong></p>
    <p>Percentage: <strong>${percentage.toFixed(2)}%</strong></p>
  `;
});




/*submitButton.addEventListener("click", () => {
  let score = 0;
  questions.forEach((q, qIndex) => {
    const selectedIndex = selectedAnswers[qIndex];
    if (selectedIndex !== null && q.answers[selectedIndex].correct) {
      score++;
    }
  });

  quizContainer.innerHTML = `
    <h1>Quiz Completed</h1>
    <p>You scored <strong>${score}</strong> out of <strong>${questions.length}</strong></p>
  `;
});*/

showQuestion(currentQuestionIndex);
// Timer countdown
let minutes = 30;
let seconds = 0;
const timerDisplay = document.getElementById("timer");
const warningDisplay = document.getElementById("warning");
const submitBtn = document.getElementById("submit-btn");

function showWarning(message) {
  warningDisplay.textContent = message;

  // Clear after 3 seconds
  setTimeout(() => {
    warningDisplay.textContent = "";
  }, 3000);
}
function updateTimer() {
  // Format time
  let displayMinutes = minutes.toString().padStart(2, "0");
  let displaySeconds = seconds.toString().padStart(2, "0");
  timerDisplay.textContent = `${displayMinutes}:${displaySeconds}`;


  // Warn
  if (minutes === 2 && seconds === 0) {
    warningDisplay.textContent = "Only 2 minutes remaining!";
  }
  if (minutes === 1 && seconds === 0) {
    warningDisplay.textContent = "Just 1 minute left!";
  }

  // When time is up
  if (minutes === 0 && seconds === 0) {
    clearInterval(timerInterval);
    warningDisplay.textContent = "";
    submitBtn.click(); // Auto click submit
  } else {
    if (seconds === 0) {
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }
  }
}

//  before starting timeralert("Your timer will start now!");
showWarning(" Your timer will start now!");


const timerInterval = setInterval(updateTimer, 1000);

// Start 
updateTimer();

