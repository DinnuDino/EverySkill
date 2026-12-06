<!-- GRAPHIFY-INDEX | Total Lines: 57
- # Unslop Anything (L7)
- ## Overview (L10-L12)
- ## When to Use (L15-L24)
- ## The Unslop Loop (L26-L32)
- ## Examples (L34-L37)
- ## Related (L39-L43)
- ## Reference (L45-L57)
-->
---
name: unslop-anything
description: Remove AI slop from anything — UI, prose, and generated output.
---

# Unslop Anything

## Overview

Use this skill when you want to strip the generic, templated, "AI-generated" feel from something you've built: a UI, a README, a landing page, an email, or any generated output.

The core principle: **remove the unchosen defaults and replace them with decisions.** Slop is not wrong; it is unchosen — a purple gradient nobody picked, a sentence shape nobody meant.

## When to Use

**Create when:**
- A page or component feels templated or generic
- Prose reads machine-written
- You want a distinctive visual identity instead of a default look
- Generated output needs a human touch

**Don't create for:**
- Content that is already distinctive and opinionated
- Technical bugs or functional issues (fix those directly)

## The Unslop Loop

1. **Scan** — run `detect-ui.mjs` / `detect-text.mjs` to find tells
2. **Audit** — group findings by severity, note which are real vs. inferred
3. **Ground the direction** — derive a plan from the subject, not a list
4. **Rewrite** — edit the real files; no new dependencies silently
5. **Verify** — re-run the scanner; score drops, no P0 remains, render audit clean

## Examples

- `unslop ui` — frontend files: layout, colour, type, components, motion
- `unslop text` — prose: documents, articles, READMEs, emails

## Related

- `craft-anything` — build whatever you imagine from scratch
- `rust-anything` — build anything in Rust
- `frontend-design` — distinctive visual direction

## Reference

This skill's patterns are maintained at: https://github.com/erkamyaman/unslop-anything
