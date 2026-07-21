#!/usr/bin/env python3
"""Validate the current unified group frontend instead of generating retired unit files."""

import os
import re
import sys

BASE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TASKS_FILE = os.path.join(BASE, "GROUP_TASKS.md")
REQUIRED_FILES = [
    "apps/frontend/src/main.jsx",
    "apps/frontend/src/app/surface-registry.js",
    "apps/frontend/src/surfaces/central-8101/CentralApp.jsx",
    "apps/frontend/src/shared/features/group-portal/GroupPortalApp.jsx",
    "apps/frontend/src/surfaces/group-3-8104/Group3App.jsx",
    "database/init/001_schema.sql",
    "database/init/002_seed.sql",
    "database/init/003_current_data.sql",
]

errors = []
for relative_path in REQUIRED_FILES:
    if not os.path.isfile(os.path.join(BASE, relative_path)):
        errors.append(f"missing: {relative_path}")

with open(TASKS_FILE, encoding="utf-8") as task_file:
    content = task_file.read()

groups = re.findall(r"^## กลุ่มที่\s+(\d+):", content, flags=re.MULTILINE)
lesson_refs = re.findall(r"HSK[123]\s+L\d+", content)
if groups != ["1", "2", "3", "4", "5"]:
    errors.append(f"expected groups 1-5, found {groups}")
if len(lesson_refs) != 48:
    errors.append(f"expected 48 lesson assignments, found {len(lesson_refs)}")

if errors:
    print("❌ ตรวจโครงสร้างไม่ผ่าน")
    for error in errors:
        print(f"  - {error}")
    sys.exit(1)

print("✅ โครงสร้างปัจจุบันถูกต้อง: Central surface + shared group portal + Group 3 surface")
print("✅ GROUP_TASKS.md มีกลุ่ม 1-5 และการมอบหมายครบ 48 บท")
print("ℹ️ ไม่สร้าง legacy-units เพิ่ม เพราะระบบปัจจุบันอ่านบทเรียนจาก API")
