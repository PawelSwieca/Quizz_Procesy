let quiz_name = `${document.getElementsByName("quiz-name")[0].id}-v2`;
const SECRET_CATEGORY = "secret service";
const SESSION_SIZE = 25;
const MULTIPLE_CHOICE_COUNT = 15;
const SINGLE_CHOICE_COUNT = SESSION_SIZE - MULTIPLE_CHOICE_COUNT;
const EXAM_DURATION_SECONDS = 50 * 60;

let currentSessionQuestions = [];
let currentSessionIndices = [];
let sessionAnswers = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;
let selectedCategory = "ALL"; // Wybrana kategoria
let examDeadline = null;
let examTimerInterval = null;
let examExpired = false;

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
        btn.innerText = cat === "ALL" ? "Wszystkie kategorie egzaminacyjne" : cat;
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
function getPoolKey() {
    return selectedCategory === SECRET_CATEGORY ? `${quiz_name}-secret-service` : quiz_name;
}

function getPoolIndices() {
    return allQuestions
        .map((question, index) => ({question, index}))
        .filter(({question}) => (question.category === SECRET_CATEGORY) === (selectedCategory === SECRET_CATEGORY))
        .map(({index}) => index);
}

function getQuestionPool() {
    const poolKey = getPoolKey();
    let pool = localStorage.getItem(poolKey);
    if (!pool) {
        pool = shuffle(getPoolIndices());
        localStorage.setItem(poolKey, JSON.stringify(pool));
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

function selectSessionIndices(pool) {
    if (selectedCategory === SECRET_CATEGORY) {
        return shuffle([...pool]).slice(0, SESSION_SIZE);
    }

    const categoryPool = selectedCategory === "ALL"
        ? pool
        : pool.filter(index => allQuestions[index].category === selectedCategory);
    const otherPool = pool.filter(index => !categoryPool.includes(index));

    function chooseType(isMultipleChoice, count) {
        const selected = [];
        const candidateGroups = [categoryPool, otherPool];

        candidateGroups.forEach(group => {
            if (selected.length >= count) return;
            const candidates = shuffle(group.filter(index =>
                Array.isArray(allQuestions[index].correct) === isMultipleChoice
            ));
            selected.push(...candidates.slice(0, count - selected.length));
        });

        return selected;
    }

    const multipleChoiceIndices = chooseType(true, MULTIPLE_CHOICE_COUNT);
    const singleChoiceIndices = chooseType(false, SINGLE_CHOICE_COUNT);
    const selected = [...multipleChoiceIndices, ...singleChoiceIndices];
    const selectedIndices = new Set(selected);
    const sessionSize = Math.min(SESSION_SIZE, pool.length);

    [categoryPool, otherPool].forEach(group => {
        if (selected.length >= sessionSize) return;
        const candidates = shuffle(group.filter(index => !selectedIndices.has(index)));
        candidates.slice(0, sessionSize - selected.length).forEach(index => {
            selected.push(index);
            selectedIndices.add(index);
        });
    });

    return shuffle(selected);
}

// Aktualizacja tekstu informacyjnego
function updatePoolInfo() {
    const filteredPool = getFilteredPool();
    const catLabel = selectedCategory === "ALL" ? "w puli egzaminacyjnej" : `w kategorii "${selectedCategory}"`;
    const mess = `Pozostało ${filteredPool.length} pytań ${catLabel} w puli do wykorzystania.`;
    document.getElementById("pool-info").innerText = mess;
    document.getElementById("pool-info2").innerText = mess;
}

// Resetowanie ręczne całej puli
document.getElementById("reset-pool-btn").addEventListener("click", () => {
    localStorage.removeItem(getPoolKey());
    updatePoolInfo();
    alert("Pula została zresetowana i przetasowana na nowo!");
});

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
document.getElementById("check-answer-btn").addEventListener("click", submitSelectedAnswers);
document.getElementById("home-btn").addEventListener("click", showHome);

function clearExamTimer() {
    if (examTimerInterval !== null) {
        clearInterval(examTimerInterval);
        examTimerInterval = null;
    }
    examDeadline = null;
}

function updateExamTimer() {
    const remainingSeconds = Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000));
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    document.getElementById("exam-timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (remainingSeconds === 0) {
        clearExamTimer();
        examExpired = true;
        showResult();
    }
}

function startExamTimer() {
    clearExamTimer();
    examExpired = false;
    examDeadline = Date.now() + EXAM_DURATION_SECONDS * 1000;
    updateExamTimer();
    examTimerInterval = setInterval(updateExamTimer, 1000);
}

// Inicjalizacja przy starcie strony
renderCategoryButtons();
updatePoolInfo();

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;

    let pool = getQuestionPool();

    if (pool.length === 0) {
        pool = shuffle(getPoolIndices());
        localStorage.setItem(getPoolKey(), JSON.stringify(pool));
    }

    const sessionIndices = selectSessionIndices(pool);
    currentSessionIndices = sessionIndices;
    currentSessionQuestions = sessionIndices.map(index => allQuestions[index]);
    sessionAnswers = currentSessionQuestions.map(() => null);

    const selectedIndices = new Set(sessionIndices);
    const remainingPool = pool.filter(index => !selectedIndices.has(index));
    localStorage.setItem(getPoolKey(), JSON.stringify(remainingPool));
    updatePoolInfo();

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    startExamTimer();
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
    const correctAnswers = Array.isArray(q.correct) ? q.correct : [q.correct];

    const progressPercent = Math.round(((currentQuestionIndex + 1) / currentSessionQuestions.length) * 100);
    document.getElementById("progress-bar").style.width = progressPercent + "%";
    const progressContainer = document.getElementById("progress-bar-container");
    progressContainer.setAttribute("aria-valuenow", progressPercent);
    document.getElementById("progress-text").innerText = `${currentQuestionIndex + 1} / ${currentSessionQuestions.length}`;

    const qTextEl = document.getElementById("question-text");
    qTextEl.textContent = q.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";
    optionsContainer.setAttribute("role", "group");
    optionsContainer.setAttribute("aria-labelledby", "question-text");
    optionsContainer.removeAttribute("aria-describedby");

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
        optDiv.setAttribute("role", "checkbox");
        optDiv.setAttribute("tabindex", "0");
        optDiv.setAttribute("aria-checked", "false");

        optDiv.addEventListener("click", function () {
            if (hasAnswered) return;

            const isSelected = this.getAttribute("aria-checked") === "true";
            this.setAttribute("aria-checked", !isSelected);
            this.classList.toggle("selected", !isSelected);
            document.getElementById("check-answer-btn").disabled =
                !document.querySelectorAll(".option[aria-checked='true']").length;
        });
        optDiv.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                this.click();
            }
        });
        optionsContainer.appendChild(optDiv);
    });

    const checkButton = document.getElementById("check-answer-btn");
    checkButton.disabled = true;
    checkButton.classList.remove("hidden");
}

function submitSelectedAnswers() {
    if (hasAnswered) return;

    const q = currentSessionQuestions[currentQuestionIndex];
    const selectedOptions = [...document.querySelectorAll(".option[aria-checked='true']")]
        .map(option => Number(option.dataset.optionIndex));

    if (selectedOptions.length === 0) return;
    const correctAnswers = Array.isArray(q.correct) ? q.correct : [q.correct];
    submitAnswer(correctAnswers, selectedOptions);
}

function submitAnswer(correctAnswers, selectedOptions) {
    hasAnswered = true;
    document.getElementById("check-answer-btn").disabled = true;

    const correctSelectedCount = selectedOptions.filter(index => correctAnswers.includes(index)).length;
    const hasIncorrectSelection = selectedOptions.some(index => !correctAnswers.includes(index));
    const earnedPoints = hasIncorrectSelection ? 0 : correctSelectedCount / correctAnswers.length;
    score += earnedPoints;
    sessionAnswers[currentQuestionIndex] = selectedOptions;

    const options = document.querySelectorAll(".option");
    options.forEach(option => {
        option.style.pointerEvents = "none";
        option.setAttribute("aria-disabled", "true");
        const isCorrect = option.dataset.isCorrect === "true";
        const isSelected = option.getAttribute("aria-checked") === "true";

        if (isCorrect) option.classList.add("correct");
        if (isSelected && !isCorrect) option.classList.add("incorrect");
    });

    const feedbackEl = document.getElementById("feedback-message");
    feedbackEl.innerText = `Za to pytanie: ${earnedPoints.toFixed(2)} / 1 pkt.`;
    feedbackEl.classList.add(earnedPoints === 1 ? "correct" : "incorrect");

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
    clearExamTimer();

    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.querySelector("#result-screen h1").textContent = examExpired ? "Czas minął!" : "Koniec egzaminu!";

    const percentage = Math.round((score / currentSessionQuestions.length) * 100);
    document.getElementById("score").innerText =
        `${score.toFixed(2)} / ${currentSessionQuestions.length} pkt (${percentage}%)`;

    renderAnswerReview();
    updatePoolInfo();
}

function renderAnswerReview() {
    const review = document.getElementById("answer-review");
    const list = document.getElementById("answer-review-list");
    list.innerHTML = "";

    currentSessionQuestions.forEach((question, questionIndex) => {
        const selected = sessionAnswers[questionIndex];
        const correctAnswers = Array.isArray(question.correct) ? question.correct : [question.correct];
        const isCorrect = selected !== null &&
            selected.length === correctAnswers.length &&
            selected.every(index => correctAnswers.includes(index));
        if (isCorrect) return;

        const item = document.createElement("li");
        const questionText = document.createElement("strong");
        questionText.textContent = question.question;
        item.appendChild(questionText);

        const selectedText = document.createElement("p");
        selectedText.textContent = selected === null
            ? "Twoja odpowiedź: brak odpowiedzi."
            : `Twoja odpowiedź: ${selected.map(index => question.options[index]).join(", ")}`;
        item.appendChild(selectedText);

        const correctText = document.createElement("p");
        correctText.textContent = `Poprawna odpowiedź: ${correctAnswers.map(index => question.options[index]).join(", ")}`;
        item.appendChild(correctText);
        list.appendChild(item);
    });

    review.classList.toggle("hidden", list.childElementCount === 0);
}

function showHome() {
    clearExamTimer();
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
    updatePoolInfo();
}