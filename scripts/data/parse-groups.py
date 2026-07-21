#!/usr/bin/env python3
"""Convert the current GROUP_TASKS.md structure to safely quoted shell variables."""

import os
import re
import shlex
import sys

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TASKS_PATH = os.path.join(BASE, "GROUP_TASKS.md")
GROUP_SURFACE_FOLDERS = {
    "1": "apps/frontend/src/surfaces/group-1-8102",
    "2": "apps/frontend/src/surfaces/group-2-8103",
    "3": "apps/frontend/src/surfaces/group-3-8104",
    "4": "apps/frontend/src/surfaces/group-4-8105",
    "5": "apps/frontend/src/surfaces/group-5-8106",
}


def shell_assignment(name, value):
    return f"{name}={shlex.quote(str(value))}"


if not os.path.exists(TASKS_PATH):
    print("echo 'Error: GROUP_TASKS.md not found' >&2")
    sys.exit(1)

groups = []
current = None
section = ""

with open(TASKS_PATH, encoding="utf-8") as task_file:
    for raw_line in task_file:
        line = raw_line.strip()
        heading = re.match(r"^## กลุ่มที่\s*(\d+)\s*:\s*(.+)$", line)
        if heading:
            current = {
                "num": heading.group(1),
                "title": heading.group(2).strip(),
                "lessons": [],
                "roles": [],
            }
            groups.append(current)
            section = ""
            continue
        if not current:
            continue
        if line == "### สมาชิก":
            section = "members"
            continue
        if line.startswith("### "):
            section = ""
            continue
        if line.startswith("- บทเรียน:"):
            current["lessons"] = re.findall(r"HSK\d+\s+L\d+", line, flags=re.IGNORECASE)
            continue
        if section == "members":
            member = re.match(r"^-\s+(.+?):\s+(.+)$", line)
            if member:
                current["roles"].append({"owner": member.group(1).strip(), "role": member.group(2).strip()})

print(shell_assignment("TOTAL_GROUPS", len(groups)))
for group_index, group in enumerate(groups):
    first_lesson = group["lessons"][0] if group["lessons"] else ""
    lesson_match = re.match(r"HSK(\d+)\s+L(\d+)", first_lesson, flags=re.IGNORECASE)
    lesson_id = f"hsk{lesson_match.group(1)}-l{int(lesson_match.group(2))}" if lesson_match else ""
    group_folder = GROUP_SURFACE_FOLDERS.get(group["num"], "apps/frontend/src/surfaces")
    print(shell_assignment(f"GROUP_NUM_{group_index}", group["num"]))
    print(shell_assignment(f"GROUP_TITLE_{group_index}", group["title"]))
    print(shell_assignment(f"GROUP_LESSON_{group_index}", lesson_id))
    print(shell_assignment(f"GROUP_ROLES_COUNT_{group_index}", len(group["roles"])))
    for role_index, role in enumerate(group["roles"]):
        print(shell_assignment(f"GROUP_ROLE_OWNER_{group_index}_{role_index}", role["owner"]))
        print(shell_assignment(f"GROUP_ROLE_UNIT_{group_index}_{role_index}", role["role"]))
        print(shell_assignment(f"GROUP_ROLE_FILE_{group_index}_{role_index}", "docs/project/group-worksheet.md"))
        print(shell_assignment(f"GROUP_ROLE_FOLDER_{group_index}_{role_index}", group_folder))
