---
name: ecc-core-rules
trigger: always_on
description: Core software engineering standards - security, coding style, testing, and git workflow.
---

# Core Engineering Guidelines

## 1. Security Guidelines (Security-First)
- **Zero Secrets in Code**: NEVER hardcode API keys, tokens, or credentials. Use environment variables. Validate required secrets at startup.
- **Input Validation**: Validate and sanitize all external and user inputs at system boundaries. Fail fast with clear error messages.
- **Injection Prevention**: Always use parameterized queries for SQL. Sanitize HTML outputs to prevent XSS. Enforce CSRF protection and proper authentication/authorization on all endpoints.
- **Security Triage**: If any vulnerability is detected, stop immediately, use `security-reviewer`, fix critical issues, and rotate any exposed credentials.

## 2. Coding Style & Quality (Immutability & Robustness)
- **Immutability First**: Create and return new objects/data structures; never mutate input parameters or shared state in place.
- **Modularity & Sizing**: Keep functions focused (<50 lines) and files concise (<400 lines typical, 800 max). Organize by domain feature rather than technical type.
- **Error Handling**: Handle errors at every layer. Never swallow exceptions or fail silently. Return actionable errors and log detailed server-side context.
- **Readability**: High cohesion, low coupling, no deep nesting (>4 levels), and clear, descriptive identifiers.

## 3. Testing Requirements (Mandatory TDD)
- **Minimum Coverage Target**: 80%+ test coverage across unit, integration, and critical path tests.
- **TDD Workflow**:
  1. RED: Write failing test first verifying expected behavior.
  2. GREEN: Implement the minimal code required to pass the test.
  3. REFACTOR: Improve design, clean up, and ensure coverage targets are met without breaking tests.
- **Isolation**: Ensure tests are deterministic, mock external services cleanly, and avoid shared test state.

## 4. Git & Development Workflow
- **Commit Format**: Conventional Commits standard (`feat: ...`, `fix: ...`, `refactor: ...`, `docs: ...`, `test: ...`, `chore: ...`, `perf: ...`).
- **Development Lifecycle**: Plan before writing code -> Test-First (TDD) -> Code Review -> Pre-commit Verification -> Commit.
- **Small, Atomic Diffs**: Keep commits focused and logically separated. Include comprehensive summaries and test evidence.
