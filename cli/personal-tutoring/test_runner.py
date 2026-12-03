#!/usr/bin/env python3
"""No-spoiler test generator, grader, and doc exporter for TeachMe."""

from __future__ import annotations

import argparse
import html
import json
import sys
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
import learn_state  # noqa: E402


def tests_dir(topic: str) -> Path:
    d = learn_state.topic_dir(topic) / "tests"
    d.mkdir(parents=True, exist_ok=True)
    return d


def sanitize_questions(questions: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Strip answers and explanations so spoilers never enter the user test sheet."""
    clean: list[dict[str, Any]] = []
    for idx, q in enumerate(questions, start=1):
        clean.append(
            {
                "id": str(q.get("id", idx)),
                "type": q.get("type", "short"),
                "prompt": q["prompt"],
                "options": q.get("options", []),
            }
        )
    return clean


def render_test_markdown(
    topic: str, test_id: str, title: str, questions: list[dict[str, Any]]
) -> str:
    lines = [
        f"# {title}",
        f"**Topic**: {topic} | **Test ID**: `{test_id}`",
        "",
        "> Submit your answers when ready. Answers are hidden until graded.",
        "",
    ]
    for q in questions:
        lines.append(f"### Q{q['id']}. {q['prompt']}")
        options = q.get("options") or []
        if options:
            for opt in options:
                lines.append(f"- {opt}")
        else:
            lines.append("_Your answer:_ ___________________________")
        lines.append("")
    return "\n".join(lines)


def render_test_html(
    topic: str, test_id: str, title: str, questions: list[dict[str, Any]]
) -> str:
    cards: list[str] = []
    for q in questions:
        opts_html = ""
        if q.get("options"):
            items = "".join(f"<li>{html.escape(str(o))}</li>" for o in q["options"])
            opts_html = f"<ul>{items}</ul>"
        else:
            opts_html = '<p><em>Your answer:</em> ___________________________</p>'
        cards.append(
            f"<section><h3>Q{html.escape(q['id'])}. {html.escape(q['prompt'])}</h3>{opts_html}</section>"
        )
    body = "\n".join(cards)
    return (
        "<!doctype html>\n<html lang='en'><head><meta charset='utf-8'>"
        f"<title>{html.escape(title)}</title>"
        "<style>body{font-family:system-ui,sans-serif;max-width:760px;margin:2rem auto;padding:0 1rem;line-height:1.5}"
        "section{border-bottom:1px solid #ddd;padding:1rem 0}</style></head><body>"
        f"<h1>{html.escape(title)}</h1>"
        f"<p><strong>Topic:</strong> {html.escape(topic)} | <strong>Test ID:</strong> <code>{html.escape(test_id)}</code></p>"
        f"{body}</body></html>\n"
    )


def render_gdoc_text(
    topic: str, test_id: str, title: str, questions: list[dict[str, Any]]
) -> str:
    lines = [title, f"Topic: {topic} | Test ID: {test_id}", "=" * 50, ""]
    for q in questions:
        lines.append(f"Q{q['id']}. {q['prompt']}")
        for opt in q.get("options") or []:
            lines.append(f"   [ ] {opt}")
        if not q.get("options"):
            lines.append("   Answer: ________________________________________")
        lines.append("")
    return "\n".join(lines)


def cmd_create_test(args: argparse.Namespace) -> int:
    raw = (
        json.loads(Path(args.questions_file).read_text(encoding="utf-8-sig"))
        if args.questions_file
        else json.loads(args.questions_json)
    )
    questions = raw if isinstance(raw, list) else raw.get("questions", [])
    if not questions:
        raise ValueError("No questions provided")

    tdir = tests_dir(args.topic)
    test_id = args.test_id
    title = args.title or f"{args.topic} — {test_id}"

    # 1. Hidden answer key (never included in user-facing test sheets)
    key_data = {
        "topic": args.topic,
        "test_id": test_id,
        "title": title,
        "created_at": learn_state.utc_now(),
        "questions": [
            {
                "id": str(q.get("id", i)),
                "prompt": q["prompt"],
                "answer": str(q["answer"]),
                "concept": q.get("concept", args.topic),
                "importance": q.get("importance", "high"),
                "real_world_use": q.get("real_world_use", ""),
                "explanation": q.get("explanation", ""),
            }
            for i, q in enumerate(questions, start=1)
        ],
    }
    key_path = tdir / f".{test_id}.answer_key.json"
    key_path.write_text(json.dumps(key_data, indent=2, ensure_ascii=False), encoding="utf-8")

    # 2. Public no-spoiler test sheets
    public_qs = sanitize_questions(questions)
    sheet_json_path = tdir / f"{test_id}.questions.json"
    sheet_json_path.write_text(
        json.dumps({"topic": args.topic, "test_id": test_id, "title": title, "questions": public_qs}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )

    outputs: dict[str, str] = {"questions_json": str(sheet_json_path), "answer_key": str(key_path)}
    if args.format in ("md", "all"):
        md_path = tdir / f"{test_id}.md"
        md_path.write_text(render_test_markdown(args.topic, test_id, title, public_qs), encoding="utf-8")
        outputs["md"] = str(md_path)
    if args.format in ("html", "all"):
        html_path = tdir / f"{test_id}.html"
        html_path.write_text(render_test_html(args.topic, test_id, title, public_qs), encoding="utf-8")
        outputs["html"] = str(html_path)
    if args.format in ("gdoc", "all"):
        gdoc_path = tdir / f"{test_id}.gdoc.txt"
        gdoc_path.write_text(render_gdoc_text(args.topic, test_id, title, public_qs), encoding="utf-8")
        outputs["gdoc"] = str(gdoc_path)

    print(json.dumps({"status": "created", "test_id": test_id, "files": outputs}, indent=2))
    return 0


def cmd_grade(args: argparse.Namespace) -> int:
    tdir = tests_dir(args.topic)
    key_path = tdir / f".{args.test_id}.answer_key.json"
    if not key_path.exists():
        raise FileNotFoundError(f"Answer key not found at {key_path}")
    key_data = json.loads(key_path.read_text(encoding="utf-8"))

    raw_answers = (
        json.loads(Path(args.answers_file).read_text(encoding="utf-8-sig"))
        if args.answers_file
        else json.loads(args.answers_json)
    )
    user_answers = {str(k): str(v) for k, v in raw_answers.items()}

    results: list[dict[str, Any]] = []
    score = 0
    total = len(key_data["questions"])

    plan: dict[str, Any] | None = None
    json_plan_path, _ = learn_state.plan_paths(args.topic)
    if json_plan_path.exists():
        plan = learn_state.load_plan(args.topic)

    for q in key_data["questions"]:
        qid = str(q["id"])
        expected = q["answer"].strip()
        given = user_answers.get(qid, "").strip()
        correct = given.lower() == expected.lower()
        if correct:
            score += 1
        elif plan is not None:
            learn_state.upsert_mistake(
                plan,
                concept=q.get("concept", args.topic),
                question=q["prompt"],
                importance=q.get("importance", "high"),
                real_world_use=q.get("real_world_use", ""),
            )
        results.append(
            {
                "id": qid,
                "correct": correct,
                "given": given,
                "expected": expected,
                "concept": q.get("concept", ""),
                "importance": q.get("importance", ""),
                "real_world_use": q.get("real_world_use", ""),
                "explanation": q.get("explanation", ""),
            }
        )

    percent = round((score / total) * 100, 1) if total else 0.0
    if plan is not None:
        plan["test_history"].append(
            {
                "test_id": args.test_id,
                "score": score,
                "total": total,
                "percent": percent,
                "graded_at": learn_state.utc_now(),
            }
        )
        learn_state.save_plan(plan)

    print(
        json.dumps(
            {
                "topic": args.topic,
                "test_id": args.test_id,
                "score": score,
                "total": total,
                "percent": percent,
                "results": results,
            },
            indent=2,
            ensure_ascii=False,
        )
    )
    return 0


def cmd_export_doc(args: argparse.Namespace) -> int:
    tdir = tests_dir(args.topic)
    sheet_json_path = tdir / f"{args.test_id}.questions.json"
    if not sheet_json_path.exists():
        raise FileNotFoundError(f"No-spoiler question sheet not found at {sheet_json_path}")
    data = json.loads(sheet_json_path.read_text(encoding="utf-8"))
    if args.format == "html":
        out = tdir / f"{args.test_id}.html"
        out.write_text(
            render_test_html(data["topic"], data["test_id"], data["title"], data["questions"]),
            encoding="utf-8",
        )
    else:
        out = tdir / f"{args.test_id}.gdoc.txt"
        out.write_text(
            render_gdoc_text(data["topic"], data["test_id"], data["title"], data["questions"]),
            encoding="utf-8",
        )
    print(json.dumps({"status": "exported", "format": args.format, "path": str(out)}, indent=2))
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="TeachMe no-spoiler test runner")
    sub = parser.add_subparsers(dest="command", required=True)

    p_create = sub.add_parser("create-test", help="Create a no-spoiler test + hidden key")
    p_create.add_argument("--topic", required=True)
    p_create.add_argument("--test-id", required=True)
    p_create.add_argument("--title", default="")
    p_create.add_argument("--format", choices=["md", "html", "gdoc", "all"], default="md")
    p_create.add_argument("--questions-file", default="")
    p_create.add_argument("--questions-json", default="")
    p_create.set_defaults(func=cmd_create_test)

    p_grade = sub.add_parser("grade", help="Grade answers against hidden key")
    p_grade.add_argument("--topic", required=True)
    p_grade.add_argument("--test-id", required=True)
    p_grade.add_argument("--answers-file", default="")
    p_grade.add_argument("--answers-json", default="")
    p_grade.set_defaults(func=cmd_grade)

    p_export = sub.add_parser("export-doc", help="Export no-spoiler test to Google Doc text or HTML")
    p_export.add_argument("--topic", required=True)
    p_export.add_argument("--test-id", required=True)
    p_export.add_argument("--format", choices=["gdoc", "html"], default="gdoc")
    p_export.set_defaults(func=cmd_export_doc)

    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    try:
        return args.func(args)
    except Exception as exc:
        print(json.dumps({"error": str(exc)}), file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
