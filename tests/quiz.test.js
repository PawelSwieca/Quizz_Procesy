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

function createQuiz() {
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
    const storage = new Map();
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
    return { context, getElementById, options };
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
    const session = vm.runInContext("selectSessionIndices(allQuestions.map((_, i) => i))", quiz.context);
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
