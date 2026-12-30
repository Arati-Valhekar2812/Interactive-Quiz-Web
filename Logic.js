let quizcontainer = document.querySelector(".quiz-container");

let quizcontent = document.querySelector(".quiz-content");

let startbtn = document.getElementById("start-btn");

let startscreen = document.getElementById("start-screen");

let quizscreen = document.getElementById("quiz-screen");

let questionElement = document.getElementById("question");

let option = document.getElementById("option");

let optionButtons = document.querySelectorAll(".option");

let nextbtn = document.getElementById("next-btn");

let submitbtn = document.getElementById("submit-btn");

let resultscreen = document.getElementById("result-screen");

let scoreElement = document.getElementById("score");

let restartbtn = document.getElementById("restart-btn");

let categorybtn = document.querySelectorAll(".category-btn");

let categoryscreen = document.getElementById("category-screen");

let score = 0;

let progressBar = document.getElementById("progress-bar");

let progressText = document.getElementById("progress-text");

let timeDisplay = document.getElementById("timer");

let timeLeft = 30; //time start from 30seconds//

let timer; //countdown intervel store//

startbtn.addEventListener("click", () => {
  startbtn.style.display = "none";
  categoryscreen.style.display = "block";
});

let questions = [];

const quizData = {
  //==================================HTML question===========================================//
  html: [
    {
      question: "1. what is full form of HTML?",
      options: [
        "Programming Language",
        "Hyper Text Markup Language",
        "Database",
        "Operating System",
      ],
      answer: "Hyper Text Markup Language",
    },

    {
      question: "2. which tag use to create button?",
      options: ["<btn>", "<button>", "<Button>", "</button>"],
      answer: "<button>",
    },

    {
      question: "3. Which tag is used to insert an image?",
      options: ["<picture>", "<image>", "<src>", "<img>"],
      answer: "<img>",
    },

    {
      question: "4. Which tag creates the largest heading?",
      options: ["<h6>", "<head>", "<heading>", "<h1>"],
      answer: "<h1>",
    },

    {
      question: "5. Which tag is used to create a hyperlink?",
      options: ["<link>", "<url>", "<a>", "<href>"],
      answer: "<a>",
    },

    {
      question: "6. Which tag creates an ordered list?",
      options: ["<ul>", "<ol>", "<li>", "<dl>"],
      answer: "<ol>",
    },

    {
      question: "7. Which tag is used to create a table row?",
      options: ["<tr>", "<table-row>", "<td>", "<th>"],
      answer: "<tr>",
    },

    {
      question: "8. Which HTML tag is used to create a form?",
      options: ["<input>", "<form>", "<fieldset>", "<lable>"],
      answer: "<form>",
    },

    {
      question: "9. Which attribute provides alternative text for an image?",
      options: ["title", "src", "alt", "name"],
      answer: "alt",
    },

    {
      question: "10. Which tag is used to insert a line break?",
      options: ["<break>", "<br>", "<hr>", "<lb>"],
      answer: "<br>",
    },
  ],

  //=================================================Apptitude==============================================//
  math: [
    {
      question: "1) What is 20% of 250?",
      options: ["25", "40", "50", "60"],
      answer: "50",
    },

    {
      question: "2) What is 15 * 12?",
      options: ["160", "170", "180", "190"],
      answer: "180",
    },

    {
      question: "3) Find the next number: 2, 4, 8, 16, ___?",
      options: ["20", "24", "30", "32"],
      answer: "32",
    },

    {
      question: "4) If 5 pens cost ₹50, what is the cost of 1 pen?",
      options: ["₹5", "₹10", "₹15", "₹20"],
      answer: "₹10",
    },

    {
      question: "5) What is the average of 10, 20 and 30?",
      options: ["15", "20", "25", "30"],
      answer: "20",
    },

    {
      question:
        "6) A car travels 60 km in 1 hour. How far will it travel in 3 hours?",
      options: ["120 km", "150 km", "180 km", "200 km"],
      answer: "180 km",
    },

    {
      question: "7) What is 25% of 400?",
      options: ["50", "75", "100", "125"],
      answer: "100",
    },

    {
      question: "8) Find the missing number: 5, 10, 15, 20, ___?",
      options: ["22", "25", "30", "35"],
      answer: "25",
    },

    {
      question:
        "9) A product costs ₹500. If the discount is ₹100, what is the final price?",
      options: ["₹300", "₹350", "₹400", "₹450"],
      answer: "₹400",
    },

    {
      question: "10) What is the square root of 169?",
      options: ["11", "12", "13", "14"],
      answer: "13",
    },
  ],

  //===============================JavaScript========================================//
  js: [
    {
      question: "1) What is JavaScript?",
      options: [
        "Programming Language",
        "Database",
        "Operating System",
        "Web Browser",
      ],
      answer: "Programming Language",
    },

    {
      question: "2) Which keyword is used to declare a variable in JavaScript?",
      options: ["int", "var", "string", "define"],
      answer: "var",
    },

    {
      question: "3) Which symbol is used for single-line comments?",
      options: ["<!-- -->", "//", "/* */", "#"],
      answer: "//",
    },

    {
      question: "4) Which method displays a message in the console?",
      options: ["print()", "display()", "console.log()", "show()"],
      answer: "console.log()",
    },

    {
      question: "5) Which keyword declares a block-scoped variable?",
      options: ["var", "let", "print", "int"],
      answer: "let",
    },

    {
      question: "6) Which operator is used for strict equality?",
      options: ["=", "==", "===", "!="],
      answer: "===",
    },

    {
      question: "7) Which function converts a string into an integer?",
      options: ["parseInt()", "toString()", "parseFloat()", "NumberString()"],
      answer: "parseInt()",
    },

    {
      question: "8) Which event occurs when a user clicks an element?",
      options: ["onchange", "onmouseover", "onclick", "onload"],
      answer: "onclick",
    },

    {
      question: "9) Which method selects an element using its ID?",
      options: [
        "getElementById()",
        "getElementsByClass()",
        "queryAll()",
        "selectId()",
      ],
      answer: "getElementById()",
    },

    {
      question: "10) Which keyword is used to define a function?",
      options: ["method", "function", "define", "func"],
      answer: "function",
    },
  ],

  //=======================================Java===========================================//

  java: [
    {
      question: "1) Who developed Java?",
      options: [
        "James Gosling",
        "Dennis Ritchie",
        "Bjarne Stroustrup",
        "Guido van Rossum",
      ],
      answer: "James Gosling",
    },

    {
      question: "2) Java is a ______ language.",
      options: ["Procedural", "Object-Oriented", "Machine", "Assembly"],
      answer: "Object-Oriented",
    },

    {
      question: "3) Which keyword is used to create a class in Java?",
      options: ["function", "class", "define", "struct"],
      answer: "class",
    },

    {
      question: "4) Which method is the starting point of a Java program?",
      options: ["start()", "run()", "main()", "execute()"],
      answer: "main()",
    },

    {
      question: "5) Which data type is used to store integer values?",
      options: ["float", "char", "int", "boolean"],
      answer: "int",
    },

    {
      question: "6) Which symbol is used to end a statement in Java?",
      options: [".", ":", ";", ","],
      answer: ";",
    },

    {
      question: "7) Which keyword is used to inherit a class in Java?",
      options: ["implements", "extends", "inherits", "super"],
      answer: "extends",
    },

    {
      question: "8) Which of these is not a primitive data type in Java?",
      options: ["int", "char", "boolean", "String"],
      answer: "String",
    },

    {
      question: "9) Which keyword is used to create an object in Java?",
      options: ["new", "this", "static", "void"],
      answer: "new",
    },

    {
      question: "10) Java source code is compiled into which format?",
      options: ["Machine code", "Bytecode", "HTML", "Binary text"],
      answer: "Bytecode",
    },
  ],

  //==================================English=========================================//
  eng: [
    {
      question: "1) Choose the correct spelling.",
      options: ["Beautifull", "Beautiful", "Beutiful", "Beautifal"],
      answer: "Beautiful",
    },

    {
      question: "2) What is the opposite of 'Happy'?",
      options: ["Joyful", "Sad", "Excited", "Cheerful"],
      answer: "Sad",
    },

    {
      question: "3) Choose the correct article: She is ___ honest girl.",
      options: ["A", "An", "The", "No article"],
      answer: "An",
    },

    {
      question: "4) What is the past tense of 'Go'?",
      options: ["Goed", "Gone", "Went", "Going"],
      answer: "Went",
    },

    {
      question: "5) Choose the synonym of 'Big'.",
      options: ["Small", "Tiny", "Large", "Short"],
      answer: "Large",
    },

    {
      question: "6) Choose the correct sentence.",
      options: [
        "He go to school.",
        "He goes to school.",
        "He going school.",
        "He gone to school.",
      ],
      answer: "He goes to school.",
    },

    {
      question: "7) What is the plural of 'Child'?",
      options: ["Childs", "Childes", "Children", "Childrens"],
      answer: "Children",
    },

    {
      question: "8) Choose the opposite of 'Ancient'.",
      options: ["Old", "Modern", "Historic", "Past"],
      answer: "Modern",
    },

    {
      question: "9) Identify the adjective: She has a beautiful dress.",
      options: ["She", "Has", "Beautiful", "Dress"],
      answer: "Beautiful",
    },

    {
      question: "10) What is the past tense of 'Write'?",
      options: ["Wrote", "Written", "Writing", "Writes"],
      answer: "Wrote",
    },
  ],

  //============================================CSS==============================================//
  css: [
    {
      question: "1) What is the full form of CSS?",
      options: [
        "Computer Style Sheets",
        "Cascading Style Sheets",
        "Creative Style System",
        "Colorful Style Sheets",
      ],
      answer: "Cascading Style Sheets",
    },

    {
      question: "2) Which HTML tag is used to link an external CSS file?",
      options: ["<script>", "<style>", "<link>", "<css>"],
      answer: "<link>",
    },

    {
      question: "3) Which property changes the text color?",
      options: ["font-color", "color", "text-color", "background-color"],
      answer: "color",
    },

    {
      question: "4) Which property changes the background color?",
      options: ["color", "background-color", "bgcolor", "background-style"],
      answer: "background-color",
    },

    {
      question: "5) Which symbol is used to select an ID in CSS?",
      options: [".", "#", "*", "@"],
      answer: "#",
    },

    {
      question: "6) Which symbol is used to select a class in CSS?",
      options: ["#", ".", "*", "$"],
      answer: ".",
    },

    {
      question: "7) Which property is used to change text size?",
      options: ["font-style", "font-size", "text-size", "font-weight"],
      answer: "font-size",
    },

    {
      question: "8) Which CSS property makes an element a flex container?",
      options: [
        "display: block",
        "display: flex",
        "position: flex",
        "flex: display",
      ],
      answer: "display: flex",
    },

    {
      question: "9) Which property adds space inside an element?",
      options: ["margin", "padding", "border", "outline"],
      answer: "padding",
    },

    {
      question: "10) Which property is used to make text bold?",
      options: ["font-style", "font-weight", "text-align", "text-decoration"],
      answer: "font-weight",
    },
  ],

  //==========================================Computer=============================================//
  computer: [
    {
      question: "1) What is the full form of CPU?",
      options: [
        "Central Processing Unit",
        "Computer Processing Unit",
        "Central Program Unit",
        "Control Processing Unit",
      ],
      answer: "Central Processing Unit",
    },

    {
      question: "2) Which part is known as the brain of the computer?",
      options: ["Monitor", "Keyboard", "CPU", "Mouse"],
      answer: "CPU",
    },

    {
      question: "3) Which device is used to input text?",
      options: ["Monitor", "Keyboard", "Printer", "Speaker"],
      answer: "Keyboard",
    },

    {
      question: "4) Which memory is temporary?",
      options: ["ROM", "Hard Disk", "RAM", "DVD"],
      answer: "RAM",
    },

    {
      question: "5) What is the full form of URL?",
      options: [
        "Uniform Resource Locator",
        "Universal Record Link",
        "Uniform Reference Link",
        "User Resource Location",
      ],
      answer: "Uniform Resource Locator",
    },

    {
      question: "6) Which of these is an operating system?",
      options: ["Google", "Windows", "HTML", "MySQL"],
      answer: "Windows",
    },

    {
      question: "7) Which device is used to print documents?",
      options: ["Scanner", "Printer", "Mouse", "Monitor"],
      answer: "Printer",
    },

    {
      question: "8) What is the full form of USB?",
      options: [
        "Universal Serial Bus",
        "United System Board",
        "Universal System Backup",
        "User Serial Base",
      ],
      answer: "Universal Serial Bus",
    },

    {
      question: "9) Which one is an output device?",
      options: ["Keyboard", "Mouse", "Monitor", "Scanner"],
      answer: "Monitor",
    },

    {
      question: "10) Which software is used to browse the internet?",
      options: ["MS Word", "Google Chrome", "Calculator", "Paint"],
      answer: "Google Chrome",
    },
  ],
  //==================================================General=========================================//
  general: [
    {
      question: "1) What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Pune", "Kolkata"],
      answer: "New Delhi",
    },

    {
      question: "2) Who is known as the Father of the Nation in India?",
      options: [
        "Jawaharlal Nehru",
        "Mahatma Gandhi",
        "Subhas Chandra Bose",
        "Dr. B. R. Ambedkar",
      ],
      answer: "Mahatma Gandhi",
    },

    {
      question: "3) Which is the national animal of India?",
      options: ["Lion", "Elephant", "Tiger", "Leopard"],
      answer: "Tiger",
    },

    {
      question: "4) Which is the largest planet in our solar system?",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      answer: "Jupiter",
    },

    {
      question: "5) Who wrote the Indian National Anthem?",
      options: [
        "Bankim Chandra Chatterjee",
        "Rabindranath Tagore",
        "Sarojini Naidu",
        "Mahatma Gandhi",
      ],
      answer: "Rabindranath Tagore",
    },

    {
      question: "6) Which is the largest ocean in the world?",
      options: [
        "Indian Ocean",
        "Atlantic Ocean",
        "Pacific Ocean",
        "Arctic Ocean",
      ],
      answer: "Pacific Ocean",
    },

    {
      question: "7) How many colors are there in a rainbow?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },

    {
      question: "8) Which festival is known as the Festival of Lights?",
      options: ["Holi", "Diwali", "Eid", "Christmas"],
      answer: "Diwali",
    },

    {
      question: "9) Which is the currency of Japan?",
      options: ["Dollar", "Rupee", "Yen", "Euro"],
      answer: "Yen",
    },

    {
      question: "10) Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Saturn", "Mercury"],
      answer: "Mars",
    },
  ],

  //===================================================c programming======================================//
  c: [
    {
      question: "1) Who developed the C language?",
      options: [
        "James Gosling",
        "Dennis Ritchie",
        "Bjarne Stroustrup",
        "Charles Babbage",
      ],
      answer: "Dennis Ritchie",
    },

    {
      question: "2) Which symbol is used to end a statement in C?",
      options: [".", ":", ";", ","],
      answer: ";",
    },

    {
      question: "3) Which function is the starting point of a C program?",
      options: ["start()", "main()", "run()", "printf()"],
      answer: "main()",
    },

    {
      question: "4) Which header file is used for printf()?",
      options: ["stdlib.h", "math.h", "stdio.h", "string.h"],
      answer: "stdio.h",
    },

    {
      question: "5) Which format specifier is used for an integer?",
      options: ["%f", "%c", "%d", "%s"],
      answer: "%d",
    },

    {
      question: "6) Which loop executes at least once?",
      options: ["for", "while", "do-while", "nested for"],
      answer: "do-while",
    },

    {
      question: "7) Which operator is used for logical AND?",
      options: ["||", "&&", "!", "&"],
      answer: "&&",
    },

    {
      question: "8) Which keyword is used to declare a constant in C?",
      options: ["constant", "fixed", "const", "static"],
      answer: "const",
    },

    {
      question: "9) Array indexing in C starts from which number?",
      options: ["0", "1", "-1", "2"],
      answer: "0",
    },

    {
      question: "10) Which function is used to read formatted input?",
      options: ["printf()", "scanf()", "gets()", "puts()"],
      answer: "scanf()",
    },
  ],
};

//show question and option//
let currentQuestionIndex = 0;

function showQuestion() {
  submitbtn.style.display = "none";
  if (currentQuestionIndex === questions.length - 1) {
    nextbtn.style.display = "none";
    submitbtn.style.display = "block";
  } else {
    nextbtn.style.display = "block";
  }

  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.options.forEach((option, index) => {
    optionButtons[index].innerText = option;
  });

  optionButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove("selected", "Correct", "Incorrect");
  });

  startTimer();
}

//Timer //

function startTimer() {
  clearInterval(timer); // for old timer stop //
  timeLeft = 30; // again time start from 30s//
  timeDisplay.innerText = "Time: " + timeLeft + "s"; //display//

  timer = setInterval(() => {
    //as per set time again code execute//
    timeLeft--;

    if (timeLeft <= 0) {
      clearInterval(timer); //stop countdown//
      nextbtn.click(); // after time is 0 automatic next question will display//
    }

    timeDisplay.innerText = "Time: " + timeLeft + "s";
  }, 1000);
}

//for click on option //
optionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    let selectedAnswer = button.innerText; //user selected answer in selectedAnswer//
    console.log(selectedAnswer);
    if (selectedAnswer === questions[currentQuestionIndex].answer) {
      score++;

      button.classList.add("Correct");
    } else {
      button.classList.add("Incorrect");
    }

    //only one chance to selected after select all button disable//
    optionButtons.forEach((btn) => {
      btn.disabled = true;
    });
  });
});

//next button working//
nextbtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    quizscreen.style.display = "none";
    resultscreen.style.display = "block";
  }
});

submitbtn.addEventListener("click", () => {
  clearInterval(timer);
  let progress = (score / questions.length) * 100;
  progressBar.style.width = progress + "%" ; //progress update //
  progressText.innerText = progress +  "%" ;
  scoreElement.innerText = `Your Score: ${score} / ${questions.length}`;
  quizscreen.style.display = "none";
  resultscreen.style.display = "block";
});

restartbtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;

  resultscreen.style.display = "none";
  quizscreen.style.display = "block";

  showQuestion();
});

//category //

categorybtn.forEach((button) => {
  button.addEventListener("click", () => {
    let selectedCategory = button.dataset.category; //search which category get selected //
    questions = quizData[selectedCategory]; //take question of that category//
    currentQuestionIndex = 0; //get question index
    score = 0; // reset score//

    categoryscreen.style.display = "none";
    quizscreen.style.display = "block";

    showQuestion(); //show question function called//
  });
});
