const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

class Element {
    constructor() {
        this.children = [];
        this.attributes = {};
        this.dataset = {};
        this.style = {};
        this.events = {};
        this.classes = new Set();
        this.classList = {
            add: (...names) => names.forEach(name => this.classes.add(name)),
            remove: (...names) => names.forEach(name => this.classes.delete(name)),
            toggle: (name, force) => {
                const enabled = force === undefined ? !this.classes.has(name) : force;
                if (enabled) this.classes.add(name);
                else this.classes.delete(name);
            },
            contains: name => this.classes.has(name),
        };
    }

    set className(value) { this.classes = new Set(value.split(/\s+/).filter(Boolean)); }
    set innerText(value) { this.text = String(value); }
    get innerText() { return this.text ?? ""; }
    set innerHTML(value) { if (value === "") this.children = []; }
    get childElementCount() { return this.children.length; }
    setAttribute(name, value) { this.attributes[name] = String(value); }
    getAttribute(name) { return this.attributes[name] ?? null; }
    removeAttribute(name) { delete this.attributes[name]; }
    addEventListener(name, callback) { this.events[name] = callback; }
    appendChild(child) { this.children.push(child); }
    click() { if (this.events.click && !this.disabled) this.events.click.call(this); }
    keydown(key) {
        let prevented = false;
        this.events.keydown.call(this, { key, preventDefault: () => { prevented = true; } });
        return prevented;
    }
}

function createQuiz(storage = new Map()) {
    const elements = new Map();
    const getElementById = id => {
        if (!elements.has(id)) elements.set(id, new Element());
        return elements.get(id);
    };
    const options = () => getElementById("options-container").children;
    const document = {
        getElementById,
        getElementsByName: () => [{ id: "quiz" }],
        createElement: () => new Element(),
        querySelector: () => new Element(),
        querySelectorAll: selector => selector === ".option"
            ? options()
            : options().filter(option => option.getAttribute("aria-checked") === "true"),
    };
    const context = vm.createContext({
        document,
        localStorage: {
            getItem: key => storage.get(key) ?? null,
            setItem: (key, value) => storage.set(key, value),
            removeItem: key => storage.delete(key),
        },
        setInterval: () => 1,
        clearInterval: () => {},
        alert: () => {},
    });
    vm.runInContext(fs.readFileSync(path.join(root, "questions.js"), "utf8"), context);
    vm.runInContext(fs.readFileSync(path.join(root, "single_choice_script.js"), "utf8"), context);
    return { context, getElementById, options, storage };
}

function startSession(quiz, category = "ALL") {
    const startScreenHidden = quiz.getElementById("start-screen").classList.contains("hidden");
    const currentCategory = vm.runInContext("selectedCategory", quiz.context);
    if (startScreenHidden && currentCategory !== category) {
        vm.runInContext("showHome()", quiz.context);
    }

    const categoryLabel = category === "ALL" ? "Wszystkie kategorie egzaminacyjne" : category;
    const categoryButton = quiz.getElementById("category-buttons").children
        .find(button => button.innerText === categoryLabel);
    assert.ok(categoryButton, `missing category button: ${categoryLabel}`);
    categoryButton.click();
    const isStartScreenHidden = quiz.getElementById("start-screen").classList.contains("hidden");
    quiz.getElementById(isStartScreenHidden ? "restart-btn" : "start-btn").click();
    return Array.from(vm.runInContext("currentSessionIndices", quiz.context));
}

function finishSession(quiz) {
    vm.runInContext("showResult()", quiz.context);
}

function showFixture(quiz, correct) {
    quiz.context.fixture = {
        question: "Pytanie testowe",
        options: ["A", "B", "C", "D"],
        correct,
    };
    vm.runInContext(`
        currentSessionQuestions = [fixture];
        sessionAnswers = [null];
        currentQuestionIndex = 0;
        score = 0;
        showQuestion();
    `, quiz.context);
}

test("both key types use identical keyboard-accessible checkboxes", () => {
    for (const correct of [0, [0, 1]]) {
        const quiz = createQuiz();
        showFixture(quiz, correct);
        const button = quiz.getElementById("check-answer-btn");
        const container = quiz.getElementById("options-container");
        const [first, second] = quiz.options();

        assert.equal(container.getAttribute("role"), "group");
        assert.equal(container.getAttribute("aria-labelledby"), "question-text");
        assert.equal(button.disabled, true);
        assert.equal(button.classList.contains("hidden"), false);
        for (const option of quiz.options()) {
            assert.equal(option.getAttribute("role"), "checkbox");
            assert.equal(option.getAttribute("tabindex"), "0");
            assert.equal(option.getAttribute("aria-checked"), "false");
        }

        assert.equal(first.keydown(" "), true);
        assert.equal(first.getAttribute("aria-checked"), "true");
        assert.equal(button.disabled, false);
        assert.equal(second.keydown("Enter"), true);
        assert.equal(second.getAttribute("aria-checked"), "true");
        assert.equal(first.getAttribute("aria-checked"), "true");
        first.click();
        second.click();
        assert.equal(button.disabled, true);
    }
});

test("any incorrect selection gives zero, while correct-only selections keep partial credit", () => {
    for (const [correct, selected, expected] of [
        [[0, 1], [0, 1, 2], 0],
        [[0, 1], [0], 0.5],
        [[0, 1], [0, 1], 1],
        [[0, 1], [2, 3], 0],
        [0, [0, 2], 0],
        [0, [0], 1],
    ]) {
        const quiz = createQuiz();
        showFixture(quiz, correct);
        const choice = index => quiz.options().find(option => Number(option.dataset.optionIndex) === index);
        selected.forEach(index => choice(index).click());
        quiz.getElementById("check-answer-btn").click();

        assert.equal(vm.runInContext("score", quiz.context), expected);
        assert.deepEqual(Array.from(vm.runInContext("sessionAnswers[0]", quiz.context)).sort(), selected);
        assert.equal(choice(2).classList.contains("incorrect"), selected.includes(2));
        assert.equal(choice(0).getAttribute("aria-disabled"), "true");
        assert.equal(quiz.getElementById("check-answer-btn").disabled, true);
        choice(2).click();
        assert.equal(choice(2).getAttribute("aria-checked"), String(selected.includes(2)));
    }
});

test("empty selections cannot be submitted or earn points", () => {
    const quiz = createQuiz();
    showFixture(quiz, [0, 1]);

    quiz.getElementById("check-answer-btn").click();

    assert.equal(vm.runInContext("score", quiz.context), 0);
    assert.equal(vm.runInContext("sessionAnswers[0]", quiz.context), null);
    assert.equal(vm.runInContext("hasAnswered", quiz.context), false);
    assert.equal(quiz.getElementById("next-btn").classList.contains("hidden"), true);
});

test("sessions retain the 15/10 mix and the page loads local static scripts", () => {
    const quiz = createQuiz();
    const session = vm.runInContext("selectSessionIndices(getPoolIndices())", quiz.context);
    quiz.context.indices = session;
    const multipleCount = vm.runInContext(
        "indices.filter(i => Array.isArray(allQuestions[i].correct)).length", quiz.context
    );
    assert.equal(session.length, 25);
    assert.equal(new Set(session).size, 25);
    assert.equal(multipleCount, 15);
    const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
    assert.match(html, /<script src="questions\.js"><\/script>/);
    assert.match(html, /<script src="single_choice_script\.js"><\/script>/);
});

test("clean-code answer key remains intact and its distractor wording is clear", () => {
    const quiz = createQuiz();
    const question = vm.runInContext(
        'allQuestions.find(item => item.question === "Które elementy należy usunąć lub poprawić jako część czystego kodu?")',
        quiz.context
    );

    assert.deepEqual(Array.from(question.correct), [0, 1, 2]);
    assert.match(question.options[4], /Czytelne nazwy zmiennych/);
    assert.equal(question.correct.includes(4), false);
});

test("full pool cycle never repeats questions while switching between categories", () => {
    const quiz = createQuiz();
    const questionCount = vm.runInContext("getPoolIndices().length", quiz.context);
    const categories = ["ALL", ...Array.from(vm.runInContext(
        "[...new Set(allQuestions.filter(question => question.category !== 'secret service').map(question => question.category))]", quiz.context
    ))];
    const seen = new Set();
    let cycleFinished = false;

    for (let sessionNumber = 0; sessionNumber < Math.ceil(questionCount / 25) + 1; sessionNumber++) {
        const category = categories[sessionNumber % categories.length];
        const session = startSession(quiz, category);

        assert.ok(session.length > 0 && session.length <= 25);
        assert.equal(new Set(session).size, session.length);
        const multipleChoiceCount = Array.from(vm.runInContext(
            "currentSessionQuestions.map(question => Array.isArray(question.correct))",
            quiz.context
        )).filter(Boolean).length;
        if (sessionNumber === 0) assert.equal(multipleChoiceCount, 15);
        if (sessionNumber === 1) assert.equal(multipleChoiceCount, 14);
        for (const index of session) {
            assert.equal(seen.has(index), false, `question ${index} repeated before the pool reset`);
            seen.add(index);
        }

        finishSession(quiz);
        if (JSON.parse(quiz.storage.get("quiz-v2")).length === 0) {
            cycleFinished = true;
            break;
        }
    }

    assert.equal(cycleFinished, true);
    assert.equal(seen.size, questionCount);

    const newCycle = startSession(quiz, "ALL");
    assert.equal(newCycle.length, 25);
    assert.ok(newCycle.some(index => seen.has(index)));
});

test("interrupted sessions persist reserved questions across page reloads", () => {
    const storage = new Map();
    const firstPage = createQuiz(storage);
    const interruptedSession = startSession(firstPage, "ALL");

    assert.ok(storage.has("quiz-v2"));
    assert.equal(interruptedSession.some(index => JSON.parse(storage.get("quiz-v2")).includes(index)), false);

    vm.runInContext("showHome()", firstPage.context);
    const afterHomeSession = startSession(firstPage, "Refaktoryzacja i czysty kod");
    assert.equal(afterHomeSession.some(index => interruptedSession.includes(index)), false);

    const reloadedPage = createQuiz(storage);
    const nextSession = startSession(reloadedPage, "Systemy kontroli wersji i Git");

    assert.equal(nextSession.some(index => interruptedSession.includes(index)), false);
    assert.equal(nextSession.some(index => afterHomeSession.includes(index)), false);
    assert.equal(JSON.parse(storage.get("quiz-v2")).some(index => interruptedSession.includes(index)), false);
});

test("exhausted pool starts a new persisted cycle without repeats inside the new session", () => {
    const storage = new Map([["quiz-v2", "[]"]]);
    const quiz = createQuiz(storage);
    const questionCount = vm.runInContext("getPoolIndices().length", quiz.context);

    const session = startSession(quiz);

    assert.equal(session.length, 25);
    assert.equal(new Set(session).size, 25);
    assert.equal(JSON.parse(storage.get("quiz-v2")).length, questionCount - session.length);
    assert.equal(session.some(index => JSON.parse(storage.get("quiz-v2")).includes(index)), false);
});

test("manual pool reset restores the full question bank", () => {
    const storage = new Map([["quiz-v2", JSON.stringify([1, 2, 3])]]);
    const quiz = createQuiz(storage);
    const questionCount = vm.runInContext("getPoolIndices().length", quiz.context);

    quiz.getElementById("reset-pool-btn").click();
    assert.equal(JSON.parse(storage.get("quiz-v2")).length, questionCount);

    const session = startSession(quiz);

    assert.equal(session.length, 25);
    assert.equal(JSON.parse(storage.get("quiz-v2")).length, questionCount - session.length);
});

test("secret service imports all 40 questions with the clarified answer keys", () => {
    const quiz = createQuiz();
    const questions = vm.runInContext(
        "allQuestions.filter(question => question.category === 'secret service')", quiz.context
    );
    assert.equal(questions.length, 40);
    for (const question of questions) {
        assert.equal(question.options.length, 4);
        const correct = Array.isArray(question.correct) ? question.correct : [question.correct];
        assert.ok(correct.length > 0);
        assert.equal(new Set(correct).size, correct.length);
        assert.ok(correct.every(index => index >= 0 && index < question.options.length));
    }
    assert.deepEqual(Array.from(questions[15].correct), [0, 2]);
    assert.match(questions[15].question, /natywnych asercji JUnit/);
    assert.deepEqual(Array.from(questions[26].correct), [2, 3]);
    assert.deepEqual(Array.from(questions[27].correct), [0, 2]);

    quiz.context.fixture = questions[27];
    vm.runInContext(`
        currentSessionQuestions = [fixture];
        sessionAnswers = [null];
        currentQuestionIndex = 0;
        score = 0;
        showQuestion();
    `, quiz.context);
    for (const index of [0, 2]) {
        quiz.options().find(option => Number(option.dataset.optionIndex) === index).click();
    }
    quiz.getElementById("check-answer-btn").click();
    assert.equal(vm.runInContext("score", quiz.context), 1);
});

test("secret service has an independent pool across sessions, reloads and resets", () => {
    const storage = new Map([["quiz-v2", JSON.stringify([1, 2, 3])]]);
    const quiz = createQuiz(storage);
    const originalExamPool = storage.get("quiz-v2");
    const first = startSession(quiz, "secret service");
    const secretKey = "quiz-v2-secret-service";
    assert.equal(first.length, 25);
    assert.equal(new Set(first).size, 25);
    assert.equal(vm.runInContext("currentSessionQuestions.every(q => q.category === 'secret service')", quiz.context), true);
    assert.equal(JSON.parse(storage.get(secretKey)).length, 15);
    assert.equal(storage.get("quiz-v2"), originalExamPool);

    const reloaded = createQuiz(storage);
    const second = startSession(reloaded, "secret service");
    assert.equal(second.length, 15);
    assert.equal(second.some(index => first.includes(index)), false);
    assert.equal(JSON.parse(storage.get(secretKey)).length, 0);
    assert.equal(storage.get("quiz-v2"), originalExamPool);

    const nextCycle = startSession(createQuiz(storage), "secret service");
    assert.equal(nextCycle.length, 25);
    assert.equal(JSON.parse(storage.get(secretKey)).length, 15);
    assert.equal(storage.get("quiz-v2"), originalExamPool);

    const resetPage = createQuiz(storage);
    const secretButton = resetPage.getElementById("category-buttons").children
        .find(button => button.innerText === "secret service");
    secretButton.click();
    resetPage.getElementById("reset-pool-btn").click();
    assert.equal(JSON.parse(storage.get(secretKey)).length, 40);
    assert.equal(storage.get("quiz-v2"), originalExamPool);

    const secretBeforeExamReset = storage.get(secretKey);
    resetPage.getElementById("category-buttons").children
        .find(button => button.innerText === "Wszystkie kategorie egzaminacyjne").click();
    resetPage.getElementById("reset-pool-btn").click();
    assert.equal(storage.get(secretKey), secretBeforeExamReset);
    assert.equal(JSON.parse(storage.get("quiz-v2")).length, 257);
});

test("exam sessions never use secret service questions, including category fallback", () => {
    const quiz = createQuiz();
    const examSession = startSession(quiz);
    assert.equal(examSession.length, 25);
    assert.equal(vm.runInContext(
        "currentSessionQuestions.every(question => question.category !== 'secret service')", quiz.context
    ), true);
    finishSession(quiz);
    const categorySession = startSession(quiz, "Zasady SOLID i dobre praktyki");
    assert.equal(categorySession.length, 25);
    assert.equal(vm.runInContext(
        "currentSessionQuestions.every(question => question.category !== 'secret service')", quiz.context
    ), true);
});
