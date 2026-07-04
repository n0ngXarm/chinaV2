import os
import re

script_dir = os.path.dirname(os.path.abspath(__file__))
group_tasks_path = os.path.abspath(os.path.join(script_dir, "../GROUP_TASKS.md"))

if not os.path.exists(group_tasks_path):
    print("echo 'Error: GROUP_TASKS.md not found'")
    exit(1)

with open(group_tasks_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

groups = []
current_group = None

for line in lines:
    line = line.strip()
    if line.startswith("## กลุ่มที่"):
        match = re.match(r"## กลุ่มที่\s*(\d+)\s*:\s*(.+)", line)
        if match:
            group_num = match.group(1)
            group_title = match.group(2)
            current_group = {
                "num": group_num,
                "title": group_title,
                "lesson_id": "",
                "roles": []
            }
            groups.append(current_group)
    elif line.startswith("- รหัสบทเรียน:"):
        if current_group:
            current_group["lesson_id"] = line.replace("- รหัสบทเรียน:", "").strip()
    elif line.startswith("*"):
        match = re.match(r"\*\s*\[ผู้รับผิดชอบ:\s*(.*?)\]\s*\|\s*ยูนิต:\s*(.*?)\s*\|\s*ไฟล์ย่อย:\s*(.*?)\s*\|\s*โฟลเดอร์โค้ด:\s*(.*)", line)
        if match and current_group:
            owner = match.group(1).strip()
            unit = match.group(2).strip()
            file_path = match.group(3).strip()
            folder_path = match.group(4).strip()
            current_group["roles"].append({
                "owner": owner,
                "unit": unit,
                "file": file_path,
                "folder": folder_path
            })

print(f"TOTAL_GROUPS={len(groups)}")
for i, g in enumerate(groups):
    print(f"GROUP_NUM_{i}='{g['num']}'")
    print(f"GROUP_TITLE_{i}=\"{g['title']}\"")
    print(f"GROUP_LESSON_{i}='{g['lesson_id']}'")
    print(f"GROUP_ROLES_COUNT_{i}={len(g['roles'])}")
    for j, r in enumerate(g["roles"]):
        print(f"GROUP_ROLE_OWNER_{i}_{j}=\"{r['owner']}\"")
        print(f"GROUP_ROLE_UNIT_{i}_{j}=\"{r['unit']}\"")
        print(f"GROUP_ROLE_FILE_{i}_{j}=\"{r['file']}\"")
        print(f"GROUP_ROLE_FOLDER_{i}_{j}=\"{r['folder']}\"")
