---
name: agent-loop-engineering
description: Selects and configures the optimal feedback, autonomous, or automation loop (/goal, /schedule, /automation, verification-loop, autopilot) with verifiable exit criteria, hardware-aware execution, and quota protection on Windows 8 GB RAM / Intel i3.
---

# Loop Engineering: Feedback, Autonomous & Automation Loops

Loop Engineering governs how agents execute tasks reliably without premature termination, runaway loops, or unnecessary token waste. Instead of declaring a task done immediately after writing code or blindly spinning in unconstrained cycles, select the appropriate loop tier and enforce strict, verifiable exit criteria.

---

## The 4 Loop Tiers

```
+-----------------------------------------------------------------------------------+
| TIER 1: TURN-BASED LOOP (Default Interactive)                                     |
| Quick edits, bug fixes, refactors -> Close feedback loop before stopping         |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| TIER 2: GOAL-BASED LOOP (/goal)                                                   |
| Multi-step builds, refactors, migrations -> /plan first -> Exit on verifiable proof|
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| TIER 3: TIME-BASED LOOP (/schedule)                                               |
| In-session timers, recurring monitoring -> Quota-safe intervals (no rapid polling)|
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| TIER 4: PROACTIVE LOOP (/automation Sidecars)                                     |
| Background standalone jobs -> Scripts for deterministic steps -> Daily/hourly     |
+-----------------------------------------------------------------------------------+
```

---

### Tier 1 — Turn-Based Loop (Default for Interactive Tasks)
*Use for: Single-turn edits, quick fixes, targeted updates, and interactive exploration.*

- **Rule: Always close the feedback loop before declaring done.**
  - Never stop immediately after an `edit` or `write` tool call.
  - Immediately run the relevant verification:
    - **Code changes**: Run type checks, linters, or unit tests.
    - **Web / UI changes**: Run Obscura (`obscura_fetch` / `obscura_screenshot`) to verify rendering.
    - **System configs**: Validate syntax (JSON/YAML/frontmatter) or run CLI validation (`agy plugin validate --strict`).
  - Invoke the `verification-loop` skill for pre-commit verification before concluding the turn.

---

### Tier 2 — Goal-Based Loop (`/goal` Autonomous Autopilot)
*Use for: Multi-step feature implementations, architectural refactoring, extensive test suites, and migrations.*

- **Workflow**:
  1. **Plan First**: For any non-trivial task, recommend `/plan` before starting the `/goal` execution loop to decompose the problem into discrete phases.
  2. **Define Concrete, Verifiable Stop Criteria**:
     - *Bad stop criteria*: "Make the code look better" or "Fix the bugs".
     - *Good stop criteria*: `npm test exits 0`, `pytest tests/ passes with 100% green`, `agy plugin validate --strict reports 0 errors`.
  3. **Turn & Retry Awareness**:
     - Bound execution loops with sensible maximum turns to prevent infinite retry spinning.
     - Never stop prematurely on cosmetic progress; iterate until the verification test actually passes.
     - If a blocker cannot be overcome after systematic attempts, surface the exact failing evidence to the user.

---

### Tier 3 — Time-Based Loop (`/schedule` In-Session Timers)
*Use for: In-session reminders, deferred checks, delayed verification, and periodic polling while a conversation is open.*

- **Quota-Friendly Cadence**:
  - Match schedule intervals to how often the target data or process actually changes.
  - **Never use rapid polling loops** (e.g., every 5–30 seconds); rapid LLM invocation consumes the user's 5-hour/weekly token quotas rapidly.
  - Use one-shot timers with `TimerCondition` where possible so matching messages or completions trigger early wakeups reactively.
  - Prefer intervals of hours or logical completion triggers over continuous polling.

---

### Tier 4 — Proactive Loop (`/automation` Sidecars)
*Use for: Recurring background automations that run when no active chat session is open.*

- **Design Principles**:
  - **Minimal Permissions**: Grant only the exact tool and file scopes needed for the automation.
  - **Deterministic Scripts First**: Offload deterministic data fetching, file parsing, and status checking to lightweight Python/shell scripts rather than consuming LLM reasoning tokens on routine tasks.
  - **Clear Stop & Output Criteria**: Every run must write a structured log or summary and cleanly exit.
  - **Quota-Safe Schedules**:
    - Default to daily or hourly schedules.
    - Warn the user before establishing any automation that runs more frequently than once per hour.

---

## Hardware & Quota Guardrails (Windows 8 GB RAM / Intel i3)

1. **Concurrency Cap**: Run at most 1–2 subagents concurrently during any loop to prevent CPU saturation on the 9th gen Intel i3.
2. **Deterministic Script Preference**: When scraping, transforming data, or checking system state across iterations, write a quick scratch script (`scratch/*.py`) instead of triggering repeated multi-agent LLM reasoning cycles.
3. **No Local Heavy Models**: Do not allow autonomous loops to spawn local diffusion, heavy Docker swarms, or unquantized PyTorch models.
4. **Token Quota Conservation**: Always verify tool output cleanly in the same turn to avoid extra conversational back-and-forth turns.
