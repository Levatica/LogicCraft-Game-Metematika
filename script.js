// =====================================
// LANGUAGE DICTIONARY
// =====================================

const translations = {

id: {
    pageTitle: "LogicCraft — Game Logika Matematika",

    navHome: "BERANDA",
    navGames: "PERMAINAN",
    navAbout: "TENTANG",
    launch: "MULAI →",

    eyebrow: "01 / LOGIKA & MATEMATIKA",
    heroLine1: "Berpikir dalam",
    heroLine2: "pola.",
    heroLine3: 'Satu <span class="highlight">logika.</span>',

    heroDesc: "Tantang kemampuan berpikirmu melalui teka-teki matematika, tebak angka, dan pola logika. Dua permainan, berbagai kemungkinan.",

    startPlaying: "↓ MULAI BERMAIN",
    aboutProject: "TENTANG PROYEK",

    guessTitle: "Tebak Angka",
    sequenceTitle: "Deret Matematika",
    logic01: "LOGIKA / 01",
    math02: "MATEMATIKA / 02",
    findPattern: "TEMUKAN POLA",
    limitedAttempts: "Kesempatan Terbatas",
    challenge03: "TANTANGAN / 03",
    sevenChances: "7 KESEMPATAN",
    earnPoints: "Raih Poin",
    scoring04: "SKOR / 04",

    gameCenter: "02 / PUSAT PERMAINAN",
    playground: "02 / AREA BERMAIN",
    chooseChallenge: "Pilih tantanganmu.",
    totalScore: "TOTAL SKOR KAMU",

    gameSelection: "Pilihan Permainan.",
    selectGame: "Pilih mode permainan dan uji kemampuan logikamu.",
    guessButton: "01 — TEBAK ANGKA",
    sequenceButton: "02 — DERET LOGIKA MATEMATIKA",
    exit: "KELUAR",

    howToPlay: "CARA BERMAIN",
    backMenu: "KEMBALI KE MENU",
    backGame: "KEMBALI KE PERMAINAN",
    builtWith: "DIBUAT DENGAN HTML / CSS / JAVASCRIPT",

    guessGame: "Tebak Angka Cerdas.",
    sequenceGame: "Deret Logika Matematika.",

    guessDescription: (parity) =>
        `Angka rahasianya adalah ${parity}. Tebak angka dari 1 sampai 100!`,

    even: "GENAP",
    odd: "GANJIL",

    enterGuess: "Masukkan angka tebakanmu.",
    enterNumber: "Masukkan angka...",
    attempts: "PERCOBAAN",
    possibleRange: "RENTANG KEMUNGKINAN",
    submitGuess: "KIRIM TEBAKAN →",

    invalidGuess: "Masukkan angka valid dari 1 sampai 100!",
    correctGuess: (number, points) =>
        `BENAR! Angkanya adalah ${number}. +${points} poin!`,
    tooLow: "TERLALU KECIL!",
    tooHigh: "TERLALU BESAR!",
    veryClose: "SANGAT DEKAT!",
    gameOver: (number) =>
        `PERMAINAN SELESAI! Angkanya adalah ${number}.`,

    sequenceDescription: "Tentukan angka selanjutnya dari pola berikut.",
    findNext: "TEMUKAN ANGKA BERIKUTNYA",
    enterAnswer: "Masukkan jawaban...",
    checkAnswer: "PERIKSA JAWABAN →",
    emptyAnswer: "Masukkan jawaban terlebih dahulu!",
    invalidAnswer: "Masukkan bilangan bulat yang valid!",
    correctSequence: "BENAR! +25 POIN!",
    incorrectSequence: (answer) =>
        `KURANG TEPAT. Jawaban yang benar adalah ${answer}.`,

    guessInstructions: "01 / TEBAK ANGKA",
    guessSteps: [
        "Sistem memilih angka rahasia antara <strong>1 sampai 100</strong>.",
        "Kamu mendapatkan petunjuk awal: <strong>GANJIL atau GENAP</strong>.",
        "Masukkan tebakanmu pada kolom yang tersedia.",
        "Sistem memberikan petunjuk <strong>TERLALU KECIL</strong> atau <strong>TERLALU BESAR</strong>.",
        "Gunakan informasi rentang angka untuk mempersempit kemungkinan.",
        "Kamu memiliki maksimal <strong>7 percobaan</strong>."
    ],

    scoringSystem: "SISTEM SKOR",
    sequenceInstructions: "02 / DERET LOGIKA MATEMATIKA",
    sequenceSteps: [
        "Sistem menampilkan empat angka dengan pola tertentu.",
        "Perhatikan hubungan antara setiap angka.",
        "Temukan pola matematika yang digunakan.",
        "Masukkan angka berikutnya.",
        "Tekan tombol periksa jawaban.",
        "Jawaban benar mendapatkan <strong>25 poin</strong>."
    ],

    availablePatterns: "JENIS POLA",
    patterns: [
        "01. Penjumlahan bertingkat",
        "02. Perkalian + penjumlahan",
        "03. Bilangan kuadrat",
        "04. Fibonacci"
    ],

    thanks: "Terima kasih telah bermain!",
    finalScore: "Skor akhir: "
},

en: {
    pageTitle: "LogicCraft — Mathematical Logic Games",

    navHome: "HOME",
    navGames: "GAMES",
    navAbout: "ABOUT",
    launch: "LAUNCH →",

    eyebrow: "01 / LOGIC & MATHEMATICS",
    heroLine1: "Think in",
    heroLine2: "patterns.",
    heroLine3: 'One <span class="highlight">logic.</span>',

    heroDesc: "Challenge your mind through mathematical puzzles, number guessing, and logical patterns. Two games, endless possibilities.",

    startPlaying: "↓ START PLAYING",
    aboutProject: "ABOUT PROJECT",

    guessTitle: "Guess Number",
    sequenceTitle: "Math Sequence",
    logic01: "LOGIC / 01",
    math02: "MATHEMATICS / 02",
    findPattern: "FIND THE PATTERN",
    limitedAttempts: "Limited Attempts",
    challenge03: "CHALLENGE / 03",
    sevenChances: "7 CHANCES",
    earnPoints: "Earn Points",
    scoring04: "SCORING / 04",

    gameCenter: "02 / GAME CENTER",
    playground: "02 / PLAYGROUND",
    chooseChallenge: "Choose your challenge.",
    totalScore: "YOUR TOTAL SCORE",

    gameSelection: "Game Selection.",
    selectGame: "Select a game mode and test your logical thinking.",
    guessButton: "01 — GUESS NUMBER",
    sequenceButton: "02 — MATHEMATICAL SEQUENCE",
    exit: "EXIT",

    howToPlay: "HOW TO PLAY",
    backMenu: "BACK TO MENU",
    backGame: "BACK TO GAME",
    builtWith: "BUILT WITH HTML / CSS / JAVASCRIPT",

    guessGame: "Smart Number Guessing.",
    sequenceGame: "Mathematical Sequence.",

    guessDescription: (parity) =>
        `The secret number is ${parity}. Guess a number between 1 and 100!`,

    even: "EVEN",
    odd: "ODD",

    enterGuess: "Enter your guess.",
    enterNumber: "Enter a number...",
    attempts: "ATTEMPTS",
    possibleRange: "POSSIBLE RANGE",
    submitGuess: "SUBMIT GUESS →",

    invalidGuess: "Enter a valid number between 1 and 100!",
    correctGuess: (number, points) =>
        `CORRECT! The number was ${number}. +${points} points!`,
    tooLow: "TOO LOW!",
    tooHigh: "TOO HIGH!",
    veryClose: "VERY CLOSE!",
    gameOver: (number) =>
        `GAME OVER! The number was ${number}.`,

    sequenceDescription: "Find the next number in the sequence.",
    findNext: "FIND THE NEXT NUMBER",
    enterAnswer: "Enter your answer...",
    checkAnswer: "CHECK ANSWER →",
    emptyAnswer: "Please enter your answer!",
    invalidAnswer: "Please enter a valid integer!",
    correctSequence: "CORRECT! +25 POINTS!",
    incorrectSequence: (answer) =>
        `INCORRECT. The correct answer is ${answer}.`,

    guessInstructions: "01 / GUESS NUMBER",
    guessSteps: [
        "The system selects a secret number between <strong>1 and 100</strong>.",
        "You receive an initial hint: <strong>EVEN or ODD</strong>.",
        "Enter your guess in the input field.",
        "The system provides hints: <strong>TOO LOW</strong> or <strong>TOO HIGH</strong>.",
        "Use the possible range information to narrow down the possibilities.",
        "You have a maximum of <strong>7 attempts</strong>."
    ],

    scoringSystem: "SCORING SYSTEM",
    sequenceInstructions: "02 / MATHEMATICAL SEQUENCE",
    sequenceSteps: [
        "The system displays four numbers following a specific pattern.",
        "Observe the relationship between each number.",
        "Identify the mathematical pattern.",
        "Enter the next number.",
        "Press the check answer button.",
        "Every correct answer earns <strong>25 points</strong>."
    ],

    availablePatterns: "AVAILABLE PATTERNS",
    patterns: [
        "01. Increasing addition",
        "02. Multiplication + addition",
        "03. Square numbers",
        "04. Fibonacci"
    ],

    thanks: "Thank you for playing!",
    finalScore: "Final score: "
}

};


// =====================================
// LANGUAGE SYSTEM
// =====================================

let currentLanguage = "id";

function t(key, ...args) {
    const value = translations[currentLanguage][key];

    return typeof value === "function"
        ? value(...args)
        : value;
}

function changeLanguage(language) {

    if (!translations[language]) return;

    currentLanguage = language;

    document.documentElement.lang = language;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.innerHTML = t(key);
    });

    // Perbarui halaman yang sedang dibuka.
    if (currentGame === "guess" && !instructionArea.classList.contains("hidden")) {
        guessInstructions();
    }

    if (currentGame === "sequence" && !instructionArea.classList.contains("hidden")) {
        sequenceInstructions();
    }

    if (currentGame === "guess" && !gameArea.classList.contains("hidden")) {
        updateGuessLanguage();
    }

    if (currentGame === "sequence" && !gameArea.classList.contains("hidden")) {
        updateSequenceLanguage();
    }
}


// =====================================
// GLOBAL VARIABLES
// =====================================

let score = 0;
let secret;
let attempts = 0;
let maxAttempts = 7;
let min = 1;
let max = 100;
let won = false;
let currentGame = "";

let sequenceAnswer = null;
let currentSequence = [];

const menu = document.getElementById("main-menu");
const gameArea = document.getElementById("game-area");
const instructionArea = document.getElementById("instruction-area");

const gameTitle = document.getElementById("game-title");
const description = document.getElementById("game-description");
const content = document.getElementById("game-content");
const feedback = document.getElementById("feedback");


// =====================================
// NAVIGATION
// =====================================

function scrollToGames() {
    document.getElementById("games").scrollIntoView({
        behavior: "smooth"
    });
}

function showAbout() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}

function showGame() {
    menu.classList.add("hidden");
    instructionArea.classList.add("hidden");
    gameArea.classList.remove("hidden");
    scrollToGames();
}

function backToMenu() {
    gameArea.classList.add("hidden");
    instructionArea.classList.add("hidden");
    menu.classList.remove("hidden");
    scrollToGames();
}

function showInstructions() {
    gameArea.classList.add("hidden");
    instructionArea.classList.remove("hidden");

    if (currentGame === "guess") {
        guessInstructions();
    } else {
        sequenceInstructions();
    }

    scrollToGames();
}

function backToGame() {
    instructionArea.classList.add("hidden");
    gameArea.classList.remove("hidden");
    scrollToGames();
}

function exitGame() {
    alert(
        t("thanks") + "\n" +
        t("finalScore") + score
    );
}


// =====================================
// SCORE
// =====================================

function updateScore() {
    document.getElementById("score").textContent = score;
}


// =====================================
// INSTRUCTIONS
// =====================================

function renderSteps(title, steps) {

    return `
        <h3 class="instruction-title">${title}</h3>

        <ol class="instruction-list">
            ${steps.map(step => `<li>${step}</li>`).join("")}
        </ol>
    `;
}

function guessInstructions() {

    document.getElementById("instruction-content").innerHTML = `

        ${renderSteps(t("guessInstructions"), t("guessSteps"))}

        <div class="info-panel">
            <p><span>${t("scoringSystem")}</span></p>
            ${[70,60,50,40,30,20,10].map((points, i) =>
                `<p>${t("attempts")} ${i+1} = ${points} ${currentLanguage === "id" ? "poin" : "points"}</p>`
            ).join("")}
        </div>
    `;
}

function sequenceInstructions() {

    document.getElementById("instruction-content").innerHTML = `

        ${renderSteps(t("sequenceInstructions"), t("sequenceSteps"))}

        <div class="info-panel">
            <p><span>${t("availablePatterns")}</span></p>
            ${t("patterns").map(pattern =>
                `<p>${pattern}</p>`
            ).join("")}
        </div>
    `;
}


// =====================================
// MODE 1: GUESS NUMBER
// =====================================

function startGuessGame() {

    currentGame = "guess";

    secret = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    min = 1;
    max = 100;
    won = false;

    showGame();
    renderGuessGame();
}

function renderGuessGame() {

    gameTitle.textContent = t("guessGame");

    const parity = secret % 2 === 0
        ? t("even")
        : t("odd");

    description.textContent = t("guessDescription", parity);

    feedback.textContent = "";

    content.innerHTML = `

        <p>${t("enterGuess")}</p>

        <input type="number" id="guess"
            placeholder="${t("enterNumber")}"
            min="1" max="100">

        <div class="info-panel">

            <p>
                ${t("attempts")}:
                <span id="attempt-info">${attempts} / ${maxAttempts}</span>
            </p>

            <p>
                ${t("possibleRange")}:
                <span id="range-info">${min} - ${max}</span>
            </p>

        </div>

        <button class="game-button" onclick="checkGuess()">
            ${t("submitGuess")}
        </button>
    `;

    if (won || attempts >= maxAttempts) {
        document.getElementById("guess").disabled = true;
        content.querySelector("button").disabled = true;
    } else {
        document.getElementById("guess").focus();
    }
}

function updateGuessLanguage() {

    const input = document.getElementById("guess");

    if (!input) return;

    const oldValue = input.value;

    renderGuessGame();

    const newInput = document.getElementById("guess");

    newInput.value = oldValue;
}

function checkGuess() {

    const input = document.getElementById("guess");
    const guess = Number(input.value);

    if (
        input.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        feedback.textContent = t("invalidGuess");
        return;
    }

    if (won || attempts >= maxAttempts) return;

    attempts++;

    if (guess === secret) {

        const earned = (maxAttempts - attempts + 1) * 10;

        score += earned;
        updateScore();

        feedback.textContent =
            t("correctGuess", secret, earned);

        won = true;

    } else {

        let message;

        if (guess < secret) {
            min = Math.max(min, guess + 1);
            message = t("tooLow");
        } else {
            max = Math.min(max, guess - 1);
            message = t("tooHigh");
        }

        if (Math.abs(secret - guess) <= 5) {
            message += " " + t("veryClose");
        }

        feedback.textContent = message;

        if (attempts >= maxAttempts) {
            feedback.textContent += " " + t("gameOver", secret);
        }
    }

    document.getElementById("attempt-info").textContent =
        `${attempts} / ${maxAttempts}`;

    document.getElementById("range-info").textContent =
        `${min} - ${max}`;

    input.value = "";

    if (won || attempts >= maxAttempts) {
        input.disabled = true;
        content.querySelector("button").disabled = true;
    } else {
        input.focus();
    }
}


// =====================================
// MODE 2: MATH SEQUENCE
// =====================================

function startSequenceGame() {

    currentGame = "sequence";

    const level = Math.floor(Math.random() * 4) + 1;

    let sequence = [];
    let answer;

    switch (level) {

        case 1: {
            const a = Math.floor(Math.random() * 5) + 2;

            sequence = [
                a, a + 2, a + 6, a + 12
            ];

            answer = a + 20;
            break;
        }

        case 2: {
            const s1 = Math.floor(Math.random() * 4) + 2;

            sequence = [
                s1,
                s1 * 2 + 1,
                s1 * 4 + 3,
                s1 * 8 + 7
            ];

            answer = s1 * 16 + 15;
            break;
        }

        case 3: {
            const k = Math.floor(Math.random() * 3) + 1;

            sequence = [
                1 + k, 4 + k, 9 + k, 16 + k
            ];

            answer = 25 + k;
            break;
        }

        case 4: {
            const s1 = Math.floor(Math.random() * 4) + 1;
            const s2 = Math.floor(Math.random() * 4) + 2;

            const s3 = s1 + s2;
            const s4 = s2 + s3;

            sequence = [s1, s2, s3, s4];

            answer = s3 + s4;
            break;
        }
    }

    currentSequence = sequence;
    sequenceAnswer = answer;

    showGame();
    renderSequenceGame();
}

function renderSequenceGame() {

    gameTitle.textContent = t("sequenceGame");
    description.textContent = t("sequenceDescription");

    feedback.textContent = "";

    content.innerHTML = `

        <div class="info-panel">
            <p>${t("findNext")}</p>
        </div>

        <h2>${currentSequence.join(" — ")} — ?</h2>

        <input type="number" id="sequence-answer"
            placeholder="${t("enterAnswer")}">

        <button class="game-button" onclick="checkSequence()">
            ${t("checkAnswer")}
        </button>
    `;

    if (sequenceAnswer === null) {
        return;
    }

    if (document.getElementById("sequence-answer")) {
        document.getElementById("sequence-answer").focus();
    }
}

function updateSequenceLanguage() {

    const input = document.getElementById("sequence-answer");

    if (!input) return;

    const oldValue = input.value;

    renderSequenceGame();

    const newInput = document.getElementById("sequence-answer");

    newInput.value = oldValue;
}

function checkSequence() {

    const input = document.getElementById("sequence-answer");

    if (input.value.trim() === "") {
        feedback.textContent = t("emptyAnswer");
        return;
    }

    const userAnswer = Number(input.value);

    if (!Number.isInteger(userAnswer)) {
        feedback.textContent = t("invalidAnswer");
        return;
    }

    if (userAnswer === sequenceAnswer) {

        score += 25;
        updateScore();

        feedback.textContent = t("correctSequence");

    } else {

        feedback.textContent =
            t("incorrectSequence", sequenceAnswer);
    }

    input.disabled = true;
    content.querySelector("button").disabled = true;
}


// =====================================
// INITIALIZE
// =====================================

changeLanguage("id");
loadTheme();


// =====================================
// THEME SWITCHER
// =====================================

function toggleTheme() {
    const isLight = document.body.classList.toggle("light-theme");
    const button = document.getElementById("theme-toggle");

    button.textContent = isLight ? "☾ GELAP" : "☀ TERANG";
    button.setAttribute("aria-label", isLight ? "Ganti ke tema gelap" : "Ganti ke tema terang");

    try {
        localStorage.setItem("logiccraft-theme", isLight ? "light" : "dark");
    } catch (error) {
        // Tema tetap bisa diganti meskipun penyimpanan browser tidak tersedia.
    }
}

function loadTheme() {
    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("logiccraft-theme") || "dark";
    } catch (error) {
        // Gunakan tema gelap sebagai pilihan awal.
    }

    const isLight = savedTheme === "light";
    document.body.classList.toggle("light-theme", isLight);

    const button = document.getElementById("theme-toggle");
    if (button) {
        button.textContent = isLight ? "☾ GELAP" : "☀ TERANG";
        button.setAttribute("aria-label", isLight ? "Ganti ke tema gelap" : "Ganti ke tema terang");
    }
}


// =====================================
// CALCULATOR
// =====================================

let calculatorCurrent = "0";
let calculatorPrevious = null;
let calculatorOperator = null;
let calculatorResetNext = false;

function updateCalculatorDisplay() {
    document.getElementById("calculator-display").textContent = calculatorCurrent;
}

function toggleCalculator() {
    const panel = document.getElementById("calculator-panel");
    const button = document.getElementById("calculator-toggle");
    const icon = document.getElementById("calculator-toggle-icon");
    const willOpen = panel.classList.contains("hidden");

    panel.classList.toggle("hidden", !willOpen);
    button.setAttribute("aria-expanded", String(willOpen));
    icon.textContent = willOpen ? "▲" : "▼";
}

function calculatorInput(value) {
    if (calculatorResetNext) {
        calculatorCurrent = value === "." ? "0." : value;
        calculatorResetNext = false;
    } else if (value === ".") {
        if (!calculatorCurrent.includes(".")) calculatorCurrent += ".";
    } else {
        calculatorCurrent = calculatorCurrent === "0" ? value : calculatorCurrent + value;
    }

    updateCalculatorDisplay();
}

function calculatorClear() {
    calculatorCurrent = "0";
    calculatorPrevious = null;
    calculatorOperator = null;
    calculatorResetNext = false;
    updateCalculatorDisplay();
}

function calculatorDelete() {
    if (calculatorResetNext) {
        calculatorCurrent = "0";
        calculatorResetNext = false;
    } else {
        calculatorCurrent = calculatorCurrent.length > 1
            ? calculatorCurrent.slice(0, -1)
            : "0";
        if (calculatorCurrent === "-") calculatorCurrent = "0";
    }
    updateCalculatorDisplay();
}

function calculatorChooseOperator(operator) {
    const currentValue = Number(calculatorCurrent);
    if (!Number.isFinite(currentValue)) return;

    if (calculatorOperator && !calculatorResetNext) {
        calculatorCalculate();
    }

    calculatorPrevious = Number(calculatorCurrent);
    calculatorOperator = operator;
    calculatorResetNext = true;
}

function calculatorCalculate() {
    if (calculatorOperator === null || calculatorPrevious === null) return;

    const currentValue = Number(calculatorCurrent);
    let result;

    switch (calculatorOperator) {
        case "+": result = calculatorPrevious + currentValue; break;
        case "-": result = calculatorPrevious - currentValue; break;
        case "*": result = calculatorPrevious * currentValue; break;
        case "/":
            if (currentValue === 0) {
                calculatorCurrent = "Tidak bisa ÷ 0";
                calculatorPrevious = null;
                calculatorOperator = null;
                calculatorResetNext = true;
                updateCalculatorDisplay();
                return;
            }
            result = calculatorPrevious / currentValue;
            break;
        default: return;
    }

    calculatorCurrent = String(Number(result.toPrecision(10)));
    calculatorPrevious = null;
    calculatorOperator = null;
    calculatorResetNext = true;
    updateCalculatorDisplay();
}
