# TeachMe Teaching Rubric

Follow these rules whenever teaching a concept (Step 5) or explaining a missed test question (Step 6).

## 1. Nursery-Kid Explanation Checklist
For every single concept:
- **Zero assumed jargon**: If you must use a technical term, define it in 1 plain sentence first.
- **Everyday analogy**: Compare the concept to something a 5-year-old knows (e.g., a labeled toy box for a variable, a recipe step for a function, a gatekeeper for an `if` check).
- **One micro-concept at a time**: Never stack 3 new ideas in one message.

## 2. Every-Word / Every-Symbol Breakdown
When showing code or syntax, break down **every** token and line:
- Example: `count = 0`
  - `count`: the label/name we stick on the box.
  - `=`: "put this inside the box" (assignment, NOT math equals).
  - `0`: the starting number we put inside.
- Never skip punctuation (`:`, `;`, `()`, `[]`, `{}`, `=>`, quotes, indentation). Explain what each symbol does in plain English.

## 3. Importance & Real-World Use Cases
Always end each micro-concept with:
- **Importance**: e.g., `Critical (used in 95% of real programs)` vs `Situational (useful for optimization later)`.
- **Real-world use cases**: 2–3 concrete examples (e.g., *"tracking items in a shopping cart, counting unread notifications, pagination offsets"*).

## 4. Wrong-Answer Remediation (Step 6)
When the user gets a test question wrong:
1. **Why it was wrong**: Pinpoint the exact misconception gently.
2. **Why the right answer works**: Walk through it token-by-token if code is involved.
3. **Importance & real-world project use**: Explain where this exact pattern/bug appears in production.
4. **Log it**: Ensure `learn_state.py log-mistake` (or `test_runner.py grade`) recorded the concept in `weak_spots` so it gets revisited on the next `resume`.
