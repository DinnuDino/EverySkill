<!-- GRAPHIFY-INDEX | Total Lines: 60
- # Rust Anything (L7)
- ## Overview (L10-L12)
- ## When to Use (L15-L25)
- ## The Rust Craft Loop (L28-L34)
- ## Examples (L36-L40)
- ## Related (L42-L46)
- ## Reference (L48-L60)
-->
---
name: rust-anything
description: Build anything in Rust — prototypes, CLI tools, and one-off creations.
---

# Rust Anything

## Overview

Use this skill when you want to build something in Rust without a predefined template: a prototype, a CLI tool, a one-off script, or any small Rust creation.

The core principle: **start from the thing you want, write it in Rust.** Rust Anything means going from zero to a working Rust artifact with the minimum viable setup, then extending only as needed.

## When to Use

**Create when:**
- You have an idea and want to prototype it in Rust fast
- You need a custom CLI tool or system utility
- You want a one-off Rust creation that doesn't fit a standard category
- You need to glue together crates, files, or services in an ad-hoc way

**Don't create for:**
- Production systems requiring long-term maintenance (use engineering skills)
- Well-trodden patterns with established scaffolds (use modern-rust, etc.)

## The Rust Craft Loop

1. **Define the artifact** — what does it do, who uses it, what does "done" look like?
2. **Initialize the project** — `cargo new`, minimal `Cargo.toml`
3. **Pick minimal dependencies** — only what you need
4. **Write the first version** — make it compile and run
5. **Extend incrementally** — add features only when they're needed
6. **Ship it** — `cargo run --release`, get it working

## Examples

- CLI utilities for repetitive tasks
- Small parsers and converters
- System utilities and one-off scripts
- Prototype services and APIs

## Related

- `modern-python` — Python equivalents for rapid scripting
- `building` — framework and language playbooks for established stacks
- `craft-anything` — the stack-agnostic version of this loop

## Reference

This skill's patterns are maintained at: https://github.com/erkamyaman/rust-anything
