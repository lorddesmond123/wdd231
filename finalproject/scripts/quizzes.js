
/* ==========================================
   STUDENT LEARNING HUB
   INTERACTIVE QUIZ MODULE
========================================== */

// HTML elements
const subjectSelect = document.querySelector("#quiz-subject");
const startButton = document.querySelector("#start-quiz");

const quizProgress = document.querySelector("#quiz-progress");
const questionNumber = document.querySelector("#question-number");
const quizScore = document.querySelector("#quiz-score");
const progressBar = document.querySelector("#progress-bar");

const quizArea = document.querySelector("#quiz-area");
const questionText = document.querySelector("#question-text");
const answerForm = document.querySelector("#answer-form");
const answerOptions = document.querySelector("#answer-options");
const answerFeedback = document.querySelector("#answer-feedback");

const submitButton = document.querySelector("#submit-answer");
const nextButton = document.querySelector("#next-question");

const quizResult = document.querySelector("#quiz-result");
const resultHeading = document.querySelector("#result-heading");
const resultScore = document.querySelector("#result-score");
const resultMessage = document.querySelector("#result-message");
const restartButton = document.querySelector("#restart-quiz");

const bestScoreDisplay = document.querySelector("#best-score");
const lastQuizDisplay = document.querySelector("#last-quiz");
const clearRecordButton = document.querySelector("#clear-record");
const recordMessage = document.querySelector("#record-message");


// 1. QUIZ QUESTION BANK

const questions = [

    // MATHEMATICS QUESTIONS

    {
        id: 1,
        subject: "Mathematics",
        question: "What is 12 × 5?",
        options: ["40", "50", "60", "70"],
        answer: "60",
        explanation: "12 multiplied by 5 equals 60."
    },

    {
        id: 2,
        subject: "Mathematics",
        question: "What is the value of x in x + 7 = 15?",
        options: ["6", "7", "8", "9"],
        answer: "8",
        explanation: "Subtract 7 from both sides. Therefore, x = 8."
    },

    {
        id: 3,
        subject: "Mathematics",
        question: "How many degrees are in a right angle?",
        options: ["45°", "60°", "90°", "180°"],
        answer: "90°",
        explanation: "A right angle measures exactly 90 degrees."
    },

    {
        id: 4,
        subject: "Mathematics",
        question: "What is 3/4 expressed as a percentage?",
        options: ["25%", "50%", "75%", "100%"],
        answer: "75%",
        explanation: "3 divided by 4, multiplied by 100, equals 75%."
    },

    {
        id: 5,
        subject: "Mathematics",
        question: "What is the perimeter of a square with sides of 5 cm?",
        options: ["10 cm", "15 cm", "20 cm", "25 cm"],
        answer: "20 cm",
        explanation: "A square has four equal sides. 4 × 5 = 20 cm."
    },


    // COMPUTER STUDIES QUESTIONS

    {
        id: 6,
        subject: "Computer Studies",
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit",
        explanation: "CPU means Central Processing Unit."
    },

    {
        id: 7,
        subject: "Computer Studies",
        question: "Which of these is an input device?",
        options: ["Monitor", "Printer", "Keyboard", "Speaker"],
        answer: "Keyboard",
        explanation: "A keyboard is used to enter data into a computer."
    },

    {
        id: 8,
        subject: "Computer Studies",
        question: "Which language is used to structure web pages?",
        options: ["HTML", "Python", "SQL", "C#"],
        answer: "HTML",
        explanation: "HTML provides the structure and content of web pages."
    },

    {
        id: 9,
        subject: "Computer Studies",
        question: "Which of these is an operating system?",
        options: ["Microsoft Word", "Windows", "Google Chrome", "PowerPoint"],
        answer: "Windows",
        explanation: "Windows is an operating system."
    },

    {
        id: 10,
        subject: "Computer Studies",
        question: "What does URL stand for?",
        options: [
            "Uniform Resource Locator",
            "Universal Reading Link",
            "United Resource Language",
            "Uniform Record Location"
        ],
        answer: "Uniform Resource Locator",
        explanation: "A URL is the address used to locate a resource on the web."
    }

];


// 2. QUIZ STATE

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;


// 3. LOCAL STORAGE FUNCTIONS

const STORAGE_KEY = "studentLearningHubQuizRecord";

function getSavedRecord() {

    try {

        const savedRecord = localStorage.getItem(STORAGE_KEY);

        return savedRecord ? JSON.parse(savedRecord) : {
            bestScores: {},
            lastSubject: ""
        };

    } catch (error) {

        console.error("Could not read saved quiz record:", error);

        return {
            bestScores: {},
            lastSubject: ""
        };

    }

}


function saveRecord(record) {

    try {

        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));

        return true;

    } catch (error) {

        console.error("Could not save quiz record:", error);

        recordMessage.textContent =
            "Your browser could not save this record.";

        return false;

    }

}


// 4. DISPLAY SAVED RECORD

function displaySavedRecord() {

    const record = getSavedRecord();

    const subjects = Object.keys(record.bestScores);

    if (subjects.length === 0) {

        bestScoreDisplay.textContent = "No quiz scores saved yet.";

    } else {

        bestScoreDisplay.textContent = subjects
            .map((subject) => {
                return `${subject}: ${record.bestScores[subject]} / 5`;
            })
            .join(" | ");

    }

    lastQuizDisplay.textContent = record.lastSubject
        ? `Last selected subject: ${record.lastSubject}`
        : "Complete a quiz to save your progress.";

}


// 5. START QUIZ

function startQuiz() {

    const selectedSubject = subjectSelect.value;

    currentQuestions = questions.filter(
        (question) => question.subject === selectedSubject
    );

    if (currentQuestions.length === 0) {
        return;
    }

    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    quizResult.hidden = true;
    quizArea.hidden = false;
    quizProgress.hidden = false;

    startButton.hidden = true;
    subjectSelect.disabled = true;

    const record = getSavedRecord();

    record.lastSubject = selectedSubject;

    saveRecord(record);
    displaySavedRecord();

    showQuestion();

}


// 6. DISPLAY CURRENT QUESTION

function showQuestion() {

    const currentQuestion = currentQuestions[currentQuestionIndex];

    hasAnswered = false;

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

    quizScore.textContent = `Score: ${score}`;

    const progress =
        (currentQuestionIndex / currentQuestions.length) * 100;

    progressBar.style.width = `${progress}%`;

    questionText.textContent = currentQuestion.question;

    answerOptions.innerHTML = currentQuestion.options
        .map((option, index) => `
            <label class="answer-option">
                <input
                    type="radio"
                    name="quiz-answer"
                    value="${option}"
                    required>
                <span>${option}</span>
            </label>
        `).join("");

    answerFeedback.textContent = "";

    submitButton.hidden = false;
    nextButton.hidden = true;

}


// 7. CHECK ANSWER

answerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (hasAnswered) {
        return;
    }

    const selectedAnswer = answerForm.querySelector(
        'input[name="quiz-answer"]:checked'
    );

    if (!selectedAnswer) {

        answerFeedback.textContent =
            "Please select an answer before submitting.";

        return;

    }

    const currentQuestion = currentQuestions[currentQuestionIndex];

    const isCorrect = selectedAnswer.value === currentQuestion.answer;

    if (isCorrect) {

        score++;

        answerFeedback.textContent =
            `Correct! ${currentQuestion.explanation}`;

        answerFeedback.className = "answer-feedback correct";

    } else {

        answerFeedback.textContent =
            `Incorrect. The correct answer is ${currentQuestion.answer}. ${currentQuestion.explanation}`;

        answerFeedback.className = "answer-feedback incorrect";

    }

    hasAnswered = true;

    quizScore.textContent = `Score: ${score}`;

    answerOptions.querySelectorAll("input").forEach((input) => {
        input.disabled = true;
    });

    submitButton.hidden = true;
    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestionIndex === currentQuestions.length - 1
            ? "See My Results"
            : "Next Question";

});


// 8. MOVE TO NEXT QUESTION

nextButton.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {

        showQuestion();

    } else {

        finishQuiz();

    }

});


// 9. FINISH QUIZ AND SAVE SCORE

function finishQuiz() {

    quizArea.hidden = true;
    quizProgress.hidden = true;
    quizResult.hidden = false;

    progressBar.style.width = "100%";

    resultHeading.textContent = "Well Done!";

    resultScore.textContent =
        `Your score is ${score} out of ${currentQuestions.length}.`;

    const percentage =
        Math.round((score / currentQuestions.length) * 100);

    if (percentage >= 80) {

        resultMessage.textContent =
            "Excellent work! You have demonstrated a strong understanding of this subject.";

    } else if (percentage >= 60) {

        resultMessage.textContent =
            "Good effort! Keep practising to improve your knowledge.";

    } else {

        resultMessage.textContent =
            "Keep learning. Review your lessons and try the quiz again.";

    }

    const selectedSubject = subjectSelect.value;

    const record = getSavedRecord();

    const previousBest = record.bestScores[selectedSubject] ?? 0;

    if (score > previousBest) {

        record.bestScores[selectedSubject] = score;

    }

    record.lastSubject = selectedSubject;

    saveRecord(record);

    displaySavedRecord();

}


// 10. RESTART QUIZ

function restartQuiz() {

    quizResult.hidden = true;

    startButton.hidden = false;

    subjectSelect.disabled = false;

    subjectSelect.value = getSavedRecord().lastSubject ||
        "Mathematics";

    quizArea.hidden = true;
    quizProgress.hidden = true;

}


// 11. CLEAR SAVED RECORD

clearRecordButton.addEventListener("click", () => {

    try {

        localStorage.removeItem(STORAGE_KEY);

        recordMessage.textContent = "Your saved quiz record has been cleared.";

        displaySavedRecord();

    } catch (error) {

        console.error("Could not clear quiz record:", error);

        recordMessage.textContent =
            "The saved record could not be cleared.";

    }

});


// 12. CONNECT BUTTONS

startButton.addEventListener("click", startQuiz);

restartButton.addEventListener("click", restartQuiz);


// 13. UPDATE FOOTER YEAR

const currentYear = document.querySelector("#current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// 14. INITIALIZE PAGE

displaySavedRecord();
