const snippets = [
    {
        code: `let x = 1;\nwhile (x > 0) {\n x++;\n}`,
        answer: "loop",
        explanation: "x starts at 1 and keeps increasing. JavaScript eventually loses integer precision, so x++ stops changing the value while x stays positive."
    },
    {
        code: `let count = 10;\nwhile (count > 0) {\n count -= 2;\n}`,
        answer: "halt",
        explanation: "count drops from 10 to 0 in 5 steps, then da loop stops"
    },
    {
        code: `let n = 3;\nwhile (n !== 1) {\n if (n % 2 === 0) n = n / 2;\n else n = 3 * n + 1;\n}`,
        answer: "halt",
        explanation: "this is da collatz sequence for 3 (3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1)"
    },
    {
        code: `let sum = 0.1 + 0.2;\nwhile (sum !== 0.3) {\n // Wait for 0.3\n}`,
        answer: "loop",
        explanation: "in js floating-point math, 0.1 + 0.2 equals 0.30000000000000004, so it'll never equal 0.3"
    }
];

let currentSnippet = 0;
const codeDisplay = document.getElementById("codeDisplay");
const userFeedback = document.getElementById("userFeedback");
const oracleOutput = document.getElementById("oracleOutput");
const paradoxResult = document.getElementById("paradoxResult");

function checkUserGuess(guess) {
    const item = snippets[currentSnippet];
    if (guess === item.answer) {
        userFeedback.textContent = "✅ Correct! " + item.explanation;
        userFeedback.style.color = "#16a34a";
    } else {
        userFeedback.textContent = "❌ Whoops. " + item.explanation;
        userFeedback.style.color = "#dc2626";
    }
}

document.getElementById("btnHalt").addEventListener("click", () => checkUserGuess("halt"));
document.getElementById("btnLoop").addEventListener("click", () => checkUserGuess("loop"));
document.getElementById("btnNextSnippet").addEventListener("click", () => {
    currentSnippet = (currentSnippet + 1) % snippets.length;
    codeDisplay.textContent = snippets[currentSnippet].code;
    userFeedback.textContent = "";
    oracleOutput.textContent = "Oracle Prediction: Waiting...";
});

// step trace one Collatz number at a time
let traceNumber = 7;
let traceStep = 0;
const traceNumberDisplay = document.getElementById("traceNumber");
const traceStatus = document.getElementById("traceStatus");
const traceFeedback = document.getElementById("traceFeedback");

function updateTrace() {
    traceNumberDisplay.textContent = traceNumber;
    traceStatus.textContent = `Step ${traceStep}`;
    if (traceNumber === 1) {
        traceFeedback.textContent = "Reached 1! This sequence halts.";
        document.getElementById("btnTraceNext").disabled = true;
    } else {
        traceFeedback.textContent = traceNumber % 2 === 0
            ? `${traceNumber} is even, so the next step divides it by 2.`
            : `${traceNumber} is odd, so the next step multiplies it by 3 and adds 1.`;
    }
}

document.getElementById("btnTraceNext").addEventListener("click", () => {
    if (traceNumber === 1) return;
    traceNumber = traceNumber % 2 === 0 ? traceNumber / 2 : 3 * traceNumber + 1;
    traceStep++;
    updateTrace();
});

document.getElementById("btnTraceReset").addEventListener("click", () => {
    traceNumber = 7;
    traceStep = 0;
    document.getElementById("btnTraceNext").disabled = false;
    updateTrace();
});

document.getElementById("runOracle").addEventListener("click", () => {
    const actual = snippets[currentSnippet].answer.toUpperCase();
    oracleOutput.textContent = "Oracle's analyzing code...";
    setTimeout(() => {
        oracleOutput.textContent = `Simulated Oracle prediction: ${actual}`;
    }, 500);
});

let testedHalt = false;
let testedLoop = false;

function checkParadoxCompletion() {
    if (testedHalt && testedLoop) {
        paradoxResult.innerHTML = `
        <div class="proof-result">
            <strong>Proof complete:</strong> Whether Oracle predicts HALT or LOOP, Paradox forces it to be wrong. An all-knowing Halting AI is logically impossible!
        </div>
        `;
    }
}

document.getElementById("btnForceHalt").addEventListener("click", () => {
    testedHalt = true;
    paradoxResult.innerHTML = `
    <p><strong>Oracle predicts:</strong> "Paradox will HALT."</p>
    <p><strong>Paradox reacts:</strong> Reads Oracle's output and enters an <code>infinite loop</code>!</p>
    <p class="contradiction"><strong>CONTRADICTION:</strong> Oracle said it stops, but it runs forever.</p>
    `;
    checkParadoxCompletion();
});

document.getElementById("btnForceLoop").addEventListener("click", () => {
    testedLoop = true;
    paradoxResult.innerHTML = `
    <p><strong>Oracle predicts:</strong> "Paradox will LOOP FOREVER."</p>
    <p><strong>Paradox reacts:</strong> Reads Oracle's output and immediately <code>stops (halts)</code>!</p>
    <p class="contradiction"><strong>CONTRADICTION:</strong> Oracle said it loops forever, but it stopped.</p>
    `;
    checkParadoxCompletion();
});

updateTrace();
