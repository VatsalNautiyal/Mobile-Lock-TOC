// ===========================================
// SECUREFLOW - MOBILE LOCK SIMULATOR
// TOC: DETERMINISTIC FINITE AUTOMATON (DFA)
// ===========================================

// The predefined password
const correctPattern = [1, 5, 9, 6];

// Application variables
let selectedPattern = [];
let attempts = 3;
let unlocked = false;
let blocked = false;
let drawing = false;
let currentState = "q0";

// DOM elements
const dots = document.querySelectorAll(".dot");
const patternArea = document.getElementById("patternArea");
const patternGrid = document.getElementById("patternGrid");
const svg = document.getElementById("patternLines");

const lockTitle = document.getElementById("lockTitle");
const statusMessage = document.getElementById("statusMessage");
const lockIcon = document.getElementById("lockIcon");
const lockSymbol = document.getElementById("lockSymbol");

const currentStateDisplay = document.getElementById("currentState");
const inputProcessed = document.getElementById("inputProcessed");
const authStatus = document.getElementById("authStatus");
const systemStatus = document.getElementById("systemStatus");

const attemptCount = document.getElementById("attemptCount");
const attemptBars = document.querySelectorAll(".attempt-bar");
const sequenceDisplay = document.getElementById("sequenceDisplay");
const resetButton = document.getElementById("resetButton");

// ===========================================
// CLOCK
// ===========================================

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
}

updateClock();
setInterval(updateClock, 1000);

// ===========================================
// DOT SELECTION
// ===========================================

function selectDot(dot) {
    if (!drawing || unlocked || blocked) return;

    const node = Number(dot.dataset.node);

    // Prevent selecting the same dot twice
    if (selectedPattern.includes(node)) return;

    selectedPattern.push(node);

    dot.classList.add("selected");

    updateSequenceDisplay();

    drawPatternLines();
}

// ===========================================
// POINTER EVENTS
// ===========================================

// Start drawing
patternArea.addEventListener("pointerdown", function(event) {
    if (unlocked || blocked) return;

    drawing = true;

    selectedPattern = [];

    clearVisuals();

    const dot = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    if (dot && dot.classList.contains("dot")) {
        selectDot(dot);
    }
});

// Continue drawing
window.addEventListener("pointermove", function(event) {
    if (!drawing) return;

    const dot = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    if (dot && dot.classList.contains("dot")) {
        selectDot(dot);
    }
});

// Finish drawing
window.addEventListener("pointerup", function() {
    if (!drawing) return;

    drawing = false;

    if (selectedPattern.length > 0) {
        processPattern();
    }
});

// ===========================================
// CLEAR VISUALS
// ===========================================

function clearVisuals() {
    dots.forEach(dot => {
        dot.classList.remove("selected", "correct", "wrong");
    });

    svg.innerHTML = "";
}

// ===========================================
// DRAW CONNECTING LINES
// ===========================================

function drawPatternLines() {
    svg.innerHTML = "";

    const areaRect = patternArea.getBoundingClientRect();

    for (let i = 0; i < selectedPattern.length - 1; i++) {
        const firstDot = document.querySelector(
            `[data-node="${selectedPattern[i]}"]`
        );

        const secondDot = document.querySelector(
            `[data-node="${selectedPattern[i + 1]}"]`
        );

        const rect1 = firstDot.getBoundingClientRect();
        const rect2 = secondDot.getBoundingClientRect();

        const x1 = rect1.left + rect1.width / 2 - areaRect.left;
        const y1 = rect1.top + rect1.height / 2 - areaRect.top;

        const x2 = rect2.left + rect2.width / 2 - areaRect.left;
        const y2 = rect2.top + rect2.height / 2 - areaRect.top;

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);

        svg.appendChild(line);
    }
}

// ===========================================
// UPDATE INPUT DISPLAY
// ===========================================

function updateSequenceDisplay() {
    if (selectedPattern.length === 0) {
        sequenceDisplay.innerHTML =
            '<span class="placeholder">Waiting for input...</span>';

        return;
    }

    sequenceDisplay.innerHTML = "";

    selectedPattern.forEach((number, index) => {
        const box = document.createElement("span");

        box.className = "sequence-number";
        box.textContent = number;

        sequenceDisplay.appendChild(box);

        if (index < selectedPattern.length - 1) {
            const arrow = document.createElement("span");

            arrow.className = "sequence-arrow";
            arrow.textContent = "→";

            sequenceDisplay.appendChild(arrow);
        }
    });
}

// ===========================================
// DFA PROCESSING
// ===========================================

function processPattern() {

    // Start at initial state
    currentState = "q0";

    const statePath = ["q0"];

    // Each correct input moves the automaton
    // to the next state.
    for (let i = 0; i < selectedPattern.length; i++) {

        if (selectedPattern[i] === correctPattern[i]) {

            currentState = "q" + (i + 1);

            statePath.push(currentState);

        } else {

            // Incorrect input -> rejection state
            currentState = "qR";

            break;
        }
    }

    // A pattern longer than the expected password
    // is rejected.
    if (selectedPattern.length > correctPattern.length) {
        currentState = "qR";
    }

    // Only the complete sequence reaches q4
    const accepted =
        selectedPattern.length === correctPattern.length &&
        selectedPattern.every((value, index) =>
            value === correctPattern[index]
        );

    if (accepted) {
        currentState = "q4";
        unlockPhone();
    } else {
        rejectPattern();
    }

    updateDFA(currentState);

    currentStateDisplay.textContent = currentState;

    inputProcessed.textContent =
        selectedPattern.length + " symbols";

    updateSequenceDisplay();
}

// ===========================================
// ACCEPTING STATE
// ===========================================

function unlockPhone() {
    unlocked = true;

    lockTitle.textContent = "Access Granted";
    statusMessage.textContent = "Pattern verified successfully!";
    
    lockSymbol.textContent = "✓";

    lockIcon.style.background =
        "rgba(52, 211, 153, 0.15)";

    lockIcon.style.borderColor =
        "rgba(52, 211, 153, 0.3)";

    lockIcon.style.color = "#34d399";

    systemStatus.innerHTML =
        '<span class="live-dot"></span> UNLOCKED';

    systemStatus.classList.add("unlocked");

    authStatus.textContent = "Accepted";

    dots.forEach(dot => {
        dot.classList.remove("selected");
        dot.classList.add("correct");
    });
}

// ===========================================
// REJECTION
// ===========================================

function rejectPattern() {

    attempts--;

    lockTitle.textContent = "Access Denied";

    statusMessage.textContent =
        "Incorrect pattern. Try again.";

    lockSymbol.textContent = "×";

    lockIcon.style.background =
        "rgba(251, 113, 133, 0.12)";

    lockIcon.style.borderColor =
        "rgba(251, 113, 133, 0.25)";

    lockIcon.style.color = "#fb7185";

    authStatus.textContent = "Rejected";

    dots.forEach(dot => {
        dot.classList.remove("selected");
        dot.classList.add("wrong");
    });

    updateAttempts();

    if (attempts <= 0) {
        blocked = true;

        lockTitle.textContent = "System Locked";

        statusMessage.textContent =
            "Maximum attempts reached.";

        authStatus.textContent = "Blocked";

        systemStatus.innerHTML =
            '<span class="live-dot"></span> BLOCKED';

        systemStatus.classList.remove("unlocked");
    }
}

// ===========================================
// ATTEMPTS
// ===========================================

function updateAttempts() {
    attemptCount.textContent = attempts + " / 3";

    attemptBars.forEach((bar, index) => {
        bar.classList.remove("active", "depleted");

        if (index < attempts) {
            bar.classList.add("active");
        } else {
            bar.classList.add("depleted");
        }
    });
}

// ===========================================
// DFA VISUALIZATION
// ===========================================

function updateDFA(state) {

    const states = ["q0", "q1", "q2", "q3", "q4"];

    states.forEach(id => {
        const element = document.getElementById(id);

        element.classList.remove("current", "visited");
    });

    if (state === "qR") {
        states.forEach(id => {
            document.getElementById(id)
                .classList.remove("current", "visited");
        });

        return;
    }

    const currentIndex = states.indexOf(state);

    states.forEach((id, index) => {

        const element = document.getElementById(id);

        if (index < currentIndex) {
            element.classList.add("visited");
        }

        if (index === currentIndex) {
            element.classList.add("current");
        }
    });
}

// ===========================================
// RESET
// ===========================================

function resetSimulator() {

    selectedPattern = [];

    attempts = 3;

    unlocked = false;

    blocked = false;

    drawing = false;

    currentState = "q0";

    clearVisuals();

    lockTitle.textContent = "Welcome Back";

    statusMessage.textContent =
        "Draw your unlock pattern";

    lockSymbol.textContent = "⌑";

    lockIcon.style.background =
        "rgba(96, 165, 250, 0.12)";

    lockIcon.style.borderColor =
        "rgba(96, 165, 250, 0.2)";

    lockIcon.style.color = "#60a5fa";

    systemStatus.innerHTML =
        '<span class="live-dot"></span> LOCKED';

    systemStatus.classList.remove("unlocked");

    authStatus.textContent = "Awaiting Input";

    currentStateDisplay.textContent = "q0";

    inputProcessed.textContent = "0 symbols";

    updateAttempts();

    updateDFA("q0");

    updateSequenceDisplay();
}

// ===========================================
// RESET BUTTON
// ===========================================

resetButton.addEventListener("click", resetSimulator);

// Initial state
resetSimulator();