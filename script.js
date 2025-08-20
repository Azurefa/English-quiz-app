const questions = [
    { 
        question: "Choose the correct sentence:", 
        options: ["She go to school.", "She goes to school.", "She going to school."], 
        answer: "She goes to school." 
    },
    { 
        question: "Past tense of 'eat'?", 
        options: ["ate", "eated", "eaten"], 
        answer: "ate" 
    },
    { 
        question: "Synonym of 'big'?", 
        options: ["small", "huge", "tiny"], 
        answer: "huge" 
    },
    {
        question: "Fill in the blank: I ___ to the cinema yesterday.",
        options: ["go", "goes", "went"],
        answer: "went"
    },
    {
        question: "Choose the correct question form:",
        options: ["Where you live?", "Where do you live?", "Where does you live?"],
        answer: "Where do you live?"
    },
    {
        question: "Find the antonym of 'happy':",
        options: ["sad", "glad", "excited"],
        answer: "sad"
    },
    {
        question: "Which sentence is in the future tense?",
        options: ["I am reading a book.", "I read a book yesterday.", "I will read a book tomorrow."],
        answer: "I will read a book tomorrow."
    },
    {
        question: "Choose the correct option: He ___ a doctor.",
        options: ["is", "are", "am"],
        answer: "is"
    },
    {
        question: "What is the comparative form of 'good'?",
        options: ["gooder", "more good", "better"],
        answer: "better"
    },
    {
        question: "Fill in the blank: There ___ many students in the classroom.",
        options: ["is", "are", "be"],
        answer: "are"
    },
    {
        question: "Which word is a synonym for 'fast'?",
        options: ["quick", "slow", "late"],
        answer: "quick"
    },
    {
        question: "Choose the correct sentence:",
        options: ["He don’t like apples.", "He doesn’t like apples.", "He doesn’t likes apples."],
        answer: "He doesn’t like apples."
    },
    {
        question: "Fill in the blank: They ___ playing football now.",
        options: ["is", "are", "am"],
        answer: "are"
    },
    {  
        question: "Which word is an adverb?",
        options: ["slowly", "slow", "slowness"],
        answer: "slowly"
    },
    {
        question: "Choose the correct preposition: I am interested ___ music.",
        options: ["in", "on", "at"],
        answer: "in"
    }
]

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const quizBlock = document.getElementById('quiz');
const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-btn");
const resultDiv = document.getElementById("result");

let current = 0;
let score = 0;
wrongAttempts = 0;

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    quizBlock.style.display = 'block';
    questionElement.style.display = 'block';
    answerButton.style.display = 'block';
    nextBtn.style.display = 'none';
    resultDiv.style.display = 'none';
    resultDiv.textContent = '';
    startBtn.style.display = 'none';

    current = 0;
    score = 0;
    wrongAttempts = 0;

    loadQuestion();
}


function loadQuestion() {
    let currentQuestion = questions[current];
    let questionNum = current + 1;
    questionElement.innerHTML = questionNum + "." + currentQuestion.question;
    question;

    answerButton.innerHTML = "";

    currentQuestion.options.forEach(opt => {
        let btn = document.createElement("button");
        btn.className = "btn";
        btn.textContent = opt;
        btn.onclick = () => {
            if (opt === currentQuestion.answer) {
                score++;
                nextBtn.style.display = "inline-block";
            } else {
                wrongAttempts ++;
                if (wrongAttempts === 1) {
                    alert("Wrong answer, try again!")
                } else {
                    score --;
                    alert("Wrong again, Your score decreased!");
                    nextBtn.style.display = "inline-block";
                }
            }
        };
        answerButton.appendChild(btn);
    });
};

nextBtn.addEventListener("click", () => {
    current ++;
    if (current < questions.length) {
        nextBtn.style.display = "none";
        loadQuestion();
    } else {
        finishQuiz();
    }
});

function finishQuiz() {
    document.getElementById("quiz").style.display = "none";
    nextBtn.style.display = "none";
    
    resultDiv.textContent = `You scored ${score} out of ${questions.length}`;
    resultDiv.style.display = "block";

    startBtn.textContent = "Restart";
    startBtn.style.display = "inline-block";
};


