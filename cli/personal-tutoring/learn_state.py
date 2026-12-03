#!/usr/bin/env python3
"""Persistent study plan, progress, cadence, and weak-spot state manager for TeachMe."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


def get_vault_root() -> Path:
    """Return the teachme-vault root directory."""
    override = os.environ.get("TEACHME_VAULT")
    if override:
        return Path(override)
    return Path.home() / ".gemini" / "config" / "teachme-vault"


def slugify(topic: str) -> str:
    """Convert a topic name into a safe filesystem slug."""
    slug = re.sub(r"[^a-z0-9_-]+", "-", topic.strip().lower()).strip("-")
    return slug or "untitled-topic"


def utc_now() -> str:
    """Return current UTC ISO-8601 timestamp."""
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def topic_dir(topic: str) -> Path:
    return get_vault_root() / slugify(topic)


def plan_paths(topic: str) -> tuple[Path, Path]:
    base = topic_dir(topic)
    return base / "plan.json", base / "plan.md"


def load_plan(topic: str) -> dict[str, Any]:
    json_path, _ = plan_paths(topic)
    if not json_path.exists():
        raise FileNotFoundError(f"No study plan found for topic '{topic}' at {json_path}")
    return json.loads(json_path.read_text(encoding="utf-8"))


def is_test_day(day_num: int, cadence: str, custom_interval: int) -> bool:
    if cadence == "daily":
        return True
    if cadence == "weekly":
        return day_num % 7 == 0
    if cadence == "custom" and custom_interval > 0:
        return day_num % custom_interval == 0
    return False


def build_default_schedule(
    days: int, daily_minutes: int, cadence: str, custom_interval: int
) -> list[dict[str, Any]]:
    schedule: list[dict[str, Any]] = []
    for d in range(1, days + 1):
        schedule.append(
            {
                "day": d,
                "title": f"Day {d}: Core Concept & Practice",
                "minutes": daily_minutes,
                "concepts": [],
                "test_checkpoint": is_test_day(d, cadence, custom_interval),
                "completed": False,
                "completed_at": None,
                "notes": "",
            }
        )
    return schedule


def render_plan_markdown(plan: dict[str, Any]) -> str:
    lines = [
        f"# Study Plan: {plan['topic']}",
        "",
        f"- **Goal**: {plan['goal']}",
        f"- **Days**: {plan['days']} | **Daily Time**: {plan['daily_minutes']} min",
        f"- **Current Level**: {plan['current_level']} -> **Target Level**: {plan['target_level']}",
        f"- **Test Cadence**: `{plan['cadence']}`"
        + (
            f" (every {plan['custom_interval_days']} days)"
            if plan["cadence"] == "custom"
            else ""
        ),
        f"- **Created**: {plan['created_at']} | **Updated**: {plan['updated_at']}",
        "",
        "## Schedule",
        "",
    ]
    for item in plan["schedule"]:
        mark = "x" if item.get("completed") else " "
        test_tag = " [TEST]" if item.get("test_checkpoint") else ""
        concepts = ", ".join(item.get("concepts") or [])
        concept_str = f" — {concepts}" if concepts else ""
        lines.append(
            f"- [{mark}] **Day {item['day']}** ({item.get('minutes', plan['daily_minutes'])}m){test_tag}: "
            f"{item.get('title', 'Study Session')}{concept_str}"
        )
    lines.extend(["", "## Weak Spots", ""])
    if not plan["weak_spots"]:
        lines.append("- None logged yet.")
    else:
        for w in plan["weak_spots"]:
            lines.append(
                f"- **{w['concept']}** (misses: {w.get('misses', 1)}, importance: {w.get('importance', 'normal')}) — {w.get('real_world_use', '')}"
            )
    lines.extend(["", "## Test History", ""])
    if not plan["test_history"]:
        lines.append("- No tests graded yet.")
    else:
        for t in plan["test_history"]:
            lines.append(
                f"- `{t['test_id']}`: {t['score']}/{t['total']} ({t['percent']}%) on {t['graded_at']}"
            )
    lines.append("")
    return "\n".join(lines)


def save_plan(plan: dict[str, Any]) -> tuple[Path, Path]:
    plan["updated_at"] = utc_now()
    json_path, md_path = plan_paths(plan["topic"])
    json_path.parent.mkdir(parents=True, exist_ok=True)
    json_path.write_text(json.dumps(plan, indent=2, ensure_ascii=False), encoding="utf-8")
    md_path.write_text(render_plan_markdown(plan), encoding="utf-8")
    return json_path, md_path


def cmd_init(args: argparse.Namespace) -> int:
    schedule: list[dict[str, Any]]
    if args.schedule_file:
        raw = json.loads(Path(args.schedule_file).read_text(encoding="utf-8-sig"))
        schedule = raw if isinstance(raw, list) else raw.get("schedule", [])
    elif args.schedule_json:
        raw = json.loads(args.schedule_json)
        schedule = raw if isinstance(raw, list) else raw.get("schedule", [])
    else:
        schedule = build_default_schedule(
            args.days, args.daily_minutes, args.cadence, args.custom_interval
        )

    for idx, item in enumerate(schedule, start=1):
        item.setdefault("day", idx)
        item.setdefault("title", f"Day {item['day']}: Study Session")
        item.setdefault("minutes", args.daily_minutes)
        item.setdefault("concepts", [])
        item.setdefault(
            "test_checkpoint",
            is_test_day(item["day"], args.cadence, args.custom_interval),
        )
        item.setdefault("completed", False)
        item.setdefault("completed_at", None)
        item.setdefault("notes", "")

    now = utc_now()
    plan: dict[str, Any] = {
        "topic": args.topic,
        "slug": slugify(args.topic),
        "goal": args.goal,
        "days": args.days,
        "daily_minutes": args.daily_minutes,
        "target_level": args.target_level,
        "current_level": args.current_level,
        "cadence": args.cadence,
        "custom_interval_days": args.custom_interval,
        "created_at": now,
        "updated_at": now,
        "schedule": schedule,
        "weak_spots": [],
        "test_history": [],
    }
    json_path, md_path = save_plan(plan)
    print(
        json.dumps(
            {
                "status": "initialized",
                "topic": plan["topic"],
                "slug": plan["slug"],
                "plan_json": str(json_path),
                "plan_md": str(md_path),
                "days": len(schedule),
            },
            indent=2,
        )
    )
    return 0


def cmd_status(args: argparse.Namespace) -> int:
    vault = get_vault_root()
    if not args.topic:
        if not vault.exists():
            print(json.dumps({"topics": []}, indent=2))
            return 0
        topics = []
        for p in sorted(vault.iterdir()):
            pj = p / "plan.json"
            if pj.exists():
                data = json.loads(pj.read_text(encoding="utf-8"))
                done = sum(1 for d in data.get("schedule", []) if d.get("completed"))
                topics.append(
                    {
                        "topic": data["topic"],
                        "slug": data["slug"],
                        "completed_days": done,
                        "total_days": len(data.get("schedule", [])),
                        "cadence": data.get("cadence"),
                        "weak_spots": len(data.get("weak_spots", [])),
                    }
                )
        print(json.dumps({"vault": str(vault), "topics": topics}, indent=2))
        return 0

    plan = load_plan(args.topic)
    done = sum(1 for d in plan["schedule"] if d.get("completed"))
    print(
        json.dumps(
            {
                "topic": plan["topic"],
                "slug": plan["slug"],
                "completed_days": done,
                "total_days": len(plan["schedule"]),
                "cadence": plan["cadence"],
                "weak_spots": plan["weak_spots"],
                "test_history": plan["test_history"],
            },
            indent=2,
        )
    )
    return 0


def cmd_log_day(args: argparse.Namespace) -> int:
    plan = load_plan(args.topic)
    found = None
    for item in plan["schedule"]:
        if item["day"] == args.day:
            item["completed"] = True
            item["completed_at"] = utc_now()
            if args.notes:
                item["notes"] = args.notes
            if args.concepts:
                existing = set(item.get("concepts") or [])
                for c in args.concepts:
                    if c not in existing:
                        item.setdefault("concepts", []).append(c)
                        existing.add(c)
            found = item
            break
    if found is None:
        raise ValueError(f"Day {args.day} not found in plan for '{args.topic}'")
    save_plan(plan)
    print(json.dumps({"status": "logged", "day": args.day, "item": found}, indent=2))
    return 0


def upsert_mistake(
    plan: dict[str, Any],
    concept: str,
    question: str = "",
    importance: str = "high",
    real_world_use: str = "",
) -> dict[str, Any]:
    now = utc_now()
    for w in plan["weak_spots"]:
        if w["concept"].strip().lower() == concept.strip().lower():
            w["misses"] = int(w.get("misses", 1)) + 1
            w["last_missed_at"] = now
            if question:
                w["last_question"] = question
            if importance:
                w["importance"] = importance
            if real_world_use:
                w["real_world_use"] = real_world_use
            return w

    entry = {
        "concept": concept,
        "misses": 1,
        "importance": importance,
        "real_world_use": real_world_use,
        "last_question": question,
        "last_missed_at": now,
    }
    plan["weak_spots"].append(entry)
    return entry


def cmd_log_mistake(args: argparse.Namespace) -> int:
    plan = load_plan(args.topic)
    entry = upsert_mistake(
        plan,
        concept=args.concept,
        question=args.question or "",
        importance=args.importance or "high",
        real_world_use=args.real_world_use or "",
    )
    save_plan(plan)
    print(json.dumps({"status": "mistake_logged", "entry": entry}, indent=2))
    return 0


def cmd_set_cadence(args: argparse.Namespace) -> int:
    plan = load_plan(args.topic)
    plan["cadence"] = args.cadence
    plan["custom_interval_days"] = args.custom_interval
    for item in plan["schedule"]:
        item["test_checkpoint"] = is_test_day(
            item["day"], args.cadence, args.custom_interval
        )
    save_plan(plan)
    print(
        json.dumps(
            {
                "status": "cadence_updated",
                "topic": plan["topic"],
                "cadence": plan["cadence"],
                "custom_interval_days": plan["custom_interval_days"],
            },
            indent=2,
        )
    )
    return 0


def cmd_resume(args: argparse.Namespace) -> int:
    plan = load_plan(args.topic)
    next_day = next((d for d in plan["schedule"] if not d.get("completed")), None)
    print(
        json.dumps(
            {
                "topic": plan["topic"],
                "next_day": next_day,
                "pending_weak_spots": plan["weak_spots"],
                "test_due_next": bool(next_day and next_day.get("test_checkpoint")),
            },
            indent=2,
        )
    )
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="TeachMe study state manager")
    sub = parser.add_subparsers(dest="command", required=True)

    p_init = sub.add_parser("init", help="Initialize a new study plan")
    p_init.add_argument("--topic", required=True)
    p_init.add_argument("--days", type=int, default=14)
    p_init.add_argument("--daily-minutes", type=int, default=30)
    p_init.add_argument("--target-level", default="practical intermediate")
    p_init.add_argument("--goal", default="general mastery and a small real project")
    p_init.add_argument(
        "--current-level",
        choices=["beginner", "moderate", "experienced"],
        default="beginner",
    )
    p_init.add_argument(
        "--cadence", choices=["daily", "weekly", "custom"], default="daily"
    )
    p_init.add_argument("--custom-interval", type=int, default=3)
    p_init.add_argument("--schedule-file", default="")
    p_init.add_argument("--schedule-json", default="")
    p_init.set_defaults(func=cmd_init)

    p_status = sub.add_parser("status", help="Show topic or vault status")
    p_status.add_argument("--topic", default="")
    p_status.set_defaults(func=cmd_status)

    p_log_day = sub.add_parser("log-day", help="Mark a study day completed")
    p_log_day.add_argument("--topic", required=True)
    p_log_day.add_argument("--day", type=int, required=True)
    p_log_day.add_argument("--notes", default="")
    p_log_day.add_argument("--concepts", nargs="*", default=[])
    p_log_day.set_defaults(func=cmd_log_day)

    p_mistake = sub.add_parser("log-mistake", help="Log a weak concept for review")
    p_mistake.add_argument("--topic", required=True)
    p_mistake.add_argument("--concept", required=True)
    p_mistake.add_argument("--question", default="")
    p_mistake.add_argument("--importance", default="high")
    p_mistake.add_argument("--real-world-use", default="")
    p_mistake.set_defaults(func=cmd_log_mistake)

    p_cadence = sub.add_parser("set-cadence", help="Update test cadence")
    p_cadence.add_argument("--topic", required=True)
    p_cadence.add_argument(
        "--cadence", choices=["daily", "weekly", "custom"], required=True
    )
    p_cadence.add_argument("--custom-interval", type=int, default=3)
    p_cadence.set_defaults(func=cmd_set_cadence)

    p_resume = sub.add_parser("resume", help="Get next day and weak spots to review")
    p_resume.add_argument("--topic", required=True)
    p_resume.set_defaults(func=cmd_resume)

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
