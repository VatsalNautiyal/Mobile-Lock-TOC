# Mobile Lock Simulator – Theory of Computation

An interactive mobile pattern-lock simulator developed as a Theory of Computation project. The simulator demonstrates the concept of a Deterministic Finite Automaton (DFA) through a simplified pattern-based authentication system.

## Project Overview

This project simulates a mobile phone pattern-lock mechanism using a predefined pattern. It visually demonstrates DFA state transitions, input processing, acceptance and rejection of patterns, and the role of finite automata in basic authentication systems.

## Features

- Interactive 3×3 pattern-lock interface.
- Visual representation of pattern input.
- DFA state transition visualization.
- Correct and incorrect pattern validation.
- Attempt limit and lockout simulation.
- Reset functionality.
- Responsive user interface.

## DFA Model

The simulator uses a simplified DFA model:

- **Initial State:** q0
- **Intermediate States:** q1, q2, q3
- **Accepting State:** q4
- **Rejection Logic:** Invalid patterns are rejected.

### Accepted Pattern

`1 → 5 → 9 → 6`

## Technologies Used

- HTML5
- CSS3
- JavaScript

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a browser.
4. Interact with the pattern grid to test the simulator.

## Theory of Computation Concepts

This project demonstrates:

- Deterministic Finite Automata (DFA).
- States and state transitions.
- Input alphabet.
- Initial and accepting states.
- Pattern recognition.
- Acceptance and rejection of input strings.

## Disclaimer

This is an educational simulation designed to demonstrate basic DFA concepts. It is not a real mobile security or authentication system.

---
Developed as a Theory of Computation academic project.