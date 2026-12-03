document.getElementById("total-q-count").innerText = allQuestions.length;
let quiz_name = `${document.getElementsByName("quiz-name")[0].id}-v2`;

let currentSessionQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;
let selectedCategory = "ALL"; // Wybrana kategoria

// Funkcja tasująca
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// Generowanie przycisków kategorii
function renderCategoryButtons() {
    const container = document.getElementById("category-buttons");
    if (!container) return;

    const categories = ["ALL", ...new Set(allQuestions.map(q => q.category).filter(Boolean))];
    container.innerHTML = "";

    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.innerText = cat === "ALL" ? "Wszystkie kategorie" : cat;
        btn.className = selectedCategory === cat ? "category-button selected" : "category-button";
        btn.setAttribute("aria-pressed", selectedCategory === cat);

        btn.addEventListener("click", () => {
            selectedCategory = cat;
            renderCategoryButtons();
            updatePoolInfo();
        });

        container.appendChild(btn);
    });
}

// Inicjalizacja lub pobranie puli indeksów z localStorage
function getQuestionPool() {
    let pool = localStorage.getItem(quiz_name);
    if (!pool) {
        let indices = Array.from({length: allQuestions.length}, (_, i) => i);
        pool = shuffle(indices);
        localStorage.setItem(quiz_name, JSON.stringify(pool));
    } else {
        pool = JSON.parse(pool);
    }
    return pool;
}

// Zwraca indeksy z puli pasujące do wybranej kategorii
function getFilteredPool() {
    const pool = getQuestionPool();
    if (selectedCategory === "ALL") return pool;
    return pool.filter(index => allQuestions[index].category === selectedCategory);
}

// Aktualizacja tekstu informacyjnego
function updatePoolInfo() {
    const filteredPool = getFilteredPool();
    const catLabel = selectedCategory === "ALL" ? "w całej puli" : `w kategorii "${selectedCategory}"`;
    const mess = `Pozostało ${filteredPool.length} pytań ${catLabel}, których jeszcze nie widziałeś.`;
    document.getElementById("pool-info").innerText = mess;
    document.getElementById("pool-info2").innerText = mess;
}

// Resetowanie ręczne całej puli
document.getElementById("reset-pool-btn").addEventListener("click", () => {
    localStorage.removeItem(quiz_name);
    updatePoolInfo();
    alert("Pula została zresetowana i przetasowana na nowo!");
});

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
document.getElementById("check-answer-btn").addEventListener("click", submitMultipleAnswer);
document.getElementById("home-btn").addEventListener("click", showHome);

// Inicjalizacja przy starcie strony
renderCategoryButtons();
updatePoolInfo();

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;

    let pool = getQuestionPool();
    let filteredPool = getFilteredPool();

    // Jeśli w wybranej kategorii skończyły się pytania, uzupełnij je z powrotem do puli
    if (filteredPool.length === 0) {
        const categoryIndices = allQuestions
            .map((q, i) => ({ q, i }))
            .filter(item => selectedCategory === "ALL" || item.q.category === selectedCategory)
            .map(item => item.i);

        pool = shuffle([...pool, ...categoryIndices]);
        localStorage.setItem(quiz_name, JSON.stringify(pool));
        filteredPool = getFilteredPool();
        alert("Przeszedłeś wszystkie pytania z tej kategorii! Pula dla niej została odświeżona.");
    }

    // Bierzemy maksymalnie 20 pytań z przefiltrowanej puli
    let sessionIndices = filteredPool.slice(0, 20);
    currentSessionQuestions = sessionIndices.map(index => allQuestions[index]);

    // Usuwamy wylosowane pytania z głównej puli w localStorage
    pool = pool.filter(index => !sessionIndices.includes(index));
    localStorage.setItem(quiz_name, JSON.stringify(pool));

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    hasAnswered = false;
    document.getElementById("next-btn").classList.add("hidden");
    document.getElementById("check-answer-btn").classList.add("hidden");

    const feedbackEl = document.getElementById("feedback-message");
    feedbackEl.className = "feedback";
    feedbackEl.innerText = "";

    const q = currentSessionQuestions[currentQuestionIndex];
    const isMultipleChoice = Array.isArray(q.correct);
    const correctAnswers = isMultipleChoice ? q.correct : [q.correct];
    const questionHint = document.getElementById("question-hint");
    questionHint.classList.toggle("hidden", !isMultipleChoice);
    questionHint.innerText = isMultipleChoice
        ? `Wybierz wszystkie poprawne odpowiedzi. Każde poprawne zaznaczenie dodaje, a błędne odejmuje ${(
            1 / correctAnswers.length
        ).toFixed(2)} pkt. Wynik za to pytanie nie spada poniżej zera.`
        : "";

    const progressPercent = (currentQuestionIndex / currentSessionQuestions.length) * 100;
    document.getElementById("progress-bar").style.width = progressPercent + "%";
    document.getElementById("progress-text").innerText = `${currentQuestionIndex + 1} / ${currentSessionQuestions.length}`;

    const qTextEl = document.getElementById("question-text");
    qTextEl.textContent = q.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    let optionsWithIndex = q.options.map((opt, index) => ({
        text: opt,
        originalIndex: index,
    }));
    optionsWithIndex = shuffle(optionsWithIndex);

    optionsWithIndex.forEach((optObj) => {
        const optDiv = document.createElement("div");
        optDiv.className = "option";
        optDiv.textContent = optObj.text;
        optDiv.dataset.isCorrect = correctAnswers.includes(optObj.originalIndex);
        optDiv.dataset.optionIndex = optObj.originalIndex;
        optDiv.setAttribute("role", isMultipleChoice ? "checkbox" : "button");
        optDiv.setAttribute("tabindex", "0");
        if (isMultipleChoice) {
            optDiv.setAttribute("aria-checked", "false");
        }

        optDiv.addEventListener("click", function () {
            if (hasAnswered) return;

            if (isMultipleChoice) {
                const isSelected = this.getAttribute("aria-checked") === "true";
                this.setAttribute("aria-checked", !isSelected);
                this.classList.toggle("selected", !isSelected);
                document.getElementById("check-answer-btn").disabled =
                    !document.querySelectorAll(".option[aria-checked='true']").length;
                return;
            }

            this.dataset.selected = "true";
            submitAnswer(correctAnswers, [Number(this.dataset.optionIndex)], false);
        });
        optDiv.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                this.click();
            }
        });
        optionsContainer.appendChild(optDiv);
    });

    if (isMultipleChoice) {
        const checkButton = document.getElementById("check-answer-btn");
        checkButton.disabled = true;
        checkButton.classList.remove("hidden");
    }
}

function submitMultipleAnswer() {
    if (hasAnswered) return;

    const q = currentSessionQuestions[currentQuestionIndex];
    const selectedOptions = [...document.querySelectorAll(".option[aria-checked='true']")]
        .map(option => Number(option.dataset.optionIndex));

    if (selectedOptions.length === 0) return;
    submitAnswer(q.correct, selectedOptions, true);
}

function submitAnswer(correctAnswers, selectedOptions, isMultipleChoice) {
    hasAnswered = true;

    const correctSelectedCount = selectedOptions.filter(index => correctAnswers.includes(index)).length;
    const incorrectSelectedCount = selectedOptions.length - correctSelectedCount;
    const earnedPoints = isMultipleChoice
        ? Math.max(0, (correctSelectedCount - incorrectSelectedCount) / correctAnswers.length)
        : correctSelectedCount === 1 ? 1 : 0;
    score += earnedPoints;

    const options = document.querySelectorAll(".option");
    options.forEach(option => {
        option.style.pointerEvents = "none";
        const isCorrect = option.dataset.isCorrect === "true";
        const isSelected = isMultipleChoice
            ? option.getAttribute("aria-checked") === "true"
            : option.dataset.selected === "true";

        if (isCorrect) option.classList.add("correct");
        if (isSelected && !isCorrect) option.classList.add("incorrect");
    });

    const feedbackEl = document.getElementById("feedback-message");
    if (isMultipleChoice) {
        feedbackEl.innerText = `Za to pytanie: ${earnedPoints.toFixed(2)} / 1 pkt.`;
        feedbackEl.classList.add(earnedPoints === 1 ? "correct" : "incorrect");
    } else {
        const isCorrect = earnedPoints === 1;
        feedbackEl.innerText = isCorrect
            ? "Świetnie! Poprawna odpowiedź."
            : "Niestety, zła odpowiedź.";
        feedbackEl.classList.add(isCorrect ? "correct" : "incorrect");
    }

    const nextButton = document.getElementById("next-btn");
    nextButton.classList.remove("hidden");
    nextButton.innerText = currentQuestionIndex === currentSessionQuestions.length - 1
        ? "Zakończ i pokaż wynik"
        : "Następne pytanie";
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentSessionQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    const percentage = Math.round((score / currentSessionQuestions.length) * 100);
    document.getElementById("score").innerText =
        `${score.toFixed(2)} / ${currentSessionQuestions.length} pkt (${percentage}%)`;

    updatePoolInfo();
}

function showHome() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
    updatePoolInfo();
}