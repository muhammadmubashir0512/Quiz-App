const questions = [
    {
        question: "What will be the output of: console.log(typeof []) ?",
        options: ["array", "object", "undefined", "string"],
        correct: "object"
    },
    {
        question: "Which method is used to add an element at the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: "push()"
    },
    {
        question: "Which keyword is used to declare a block-scoped variable?",
        options: ["var", "let", "const", "Both let and const"],
        correct: "Both let and const"
    },
    {
        question: "What will be the result of: 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "undefined"],
        correct: "22"
    },
    {
        question: "Which method converts JSON data into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        correct: "JSON.parse()"
    },
    {
        question: "Which array method creates a new array by applying a function to each element?",
        options: ["forEach()", "map()", "filter()", "reduce()"],
        correct: "map()"
    },
    {
        question: "Which operator is used for strict equality in JavaScript?",
        options: ["==", "=", "===", "!="],
        correct: "==="
    },
    {
        question: "Which method removes the last element from an array?",
        options: ["pop()", "push()", "shift()", "slice()"],
        correct: "pop()"
    },
    {
        question: "Which keyword is used to stop a loop immediately?",
        options: ["stop", "exit", "break", "return"],
        correct: "break"
    },
    {
        question: "Which function is used to delay execution in JavaScript?",
        options: ["delay()", "setTimeout()", "wait()", "pause()"],
        correct: "setTimeout()"
    }
];

let content = document.querySelector(".box");
let sawal = document.querySelector(".question");
let ops = document.querySelector(".selection");
let scor = document.querySelector(".score");
let btn = document.querySelector(".btn");
let currcount = document.querySelector(".currcount");
let totalcount = document.querySelector(".totalcount");

let score = 0;
let currIndex = 0;
let answered = false;
let disabled = true;

function getElements() {
    return {
        sawal: document.querySelector(".question"),
        ops: document.querySelector(".selection"),
        scor: document.querySelector(".score"),
        btn: document.querySelector(".btn"),
        currcount: document.querySelector(".currcount"),
        totalcount: document.querySelector(".totalcount"),
        content: document.querySelector(".box")
    };
}

function renderQuestion(currIndex){

    const { sawal, ops, scor, btn, currcount, totalcount } = getElements();

    currcount.innerHTML = currIndex+1; 
    totalcount.innerHTML = questions.length;
    scor.innerHTML = score;

    // for displaying questions in ui
    const quest = questions[currIndex].question;
    sawal.innerHTML = quest;

    // for displaying options in ui
    const opt = questions[currIndex].options;
    ops.innerHTML = ""
    for (let index = 0; index < opt.length; index++) {
        // ops.innerHTML = ops.innerHTML + `<div class="opt2 ops">
        //                     <span class="first">${opt[index]}</span>
        //                 </div>`
        
        const span = document.createElement("span");
        span.classList.add("ops");

        span.textContent = opt[index];
        ops.appendChild(span);

    }

    // reset answered for next question clicking on options
    answered = false;
    
    // add an event listener on options click
    Array.from(document.querySelector(".selection").getElementsByTagName("span")).forEach(e => {
        e.addEventListener("click", ()=>{
            if (answered) return;

            if (e.textContent === questions[currIndex].correct) {
                e.style.backgroundColor = "green"
                e.style.color = "white";
                score++;
                getElements().scor.innerHTML = score;
            }else{
                e.style.backgroundColor = "red"
                e.style.color = "white";
            }

            answered = true;
            disabled = false;
        })
    });
}

// for displaying result in ui
function result(){
    // content.innerHTML = "";
    let remarks = score >= 8 ? "Excellent! 🎉" : score >= 5 ? "Good Job! 👍" : "Better luck next time! 😅"
    content.innerHTML = `
    <h2 class="result">Result</h2>
    <p class ="val">Score: ${score/questions.length}</p>
    <p class="accuracy">Accuracy: ${score*10}%</p>  
    <p class="remarks">Remarks: ${remarks}</p>
    <button class="restart">Restart</button>
    `
    
    document.querySelector(".restart").addEventListener("click", () => {
        score = 0;
        currIndex = 0;
        location.reload();
    });
}


// add an event listener on btn for updating ui to show next question and it's options
btn.addEventListener("click", ()=>{
    if (answered === true) {
        console.log(currIndex);
         
        currIndex = currIndex+1;
        if (currIndex < questions.length) {
            renderQuestion(currIndex);
        }else{
            result();
        }
    }
});

renderQuestion(0);