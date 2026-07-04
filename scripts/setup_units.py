#!/usr/bin/env python3
"""
setup_units.py - สร้างโครงสร้างไฟล์ยูนิตย่อยทั้งหมดจาก GROUP_TASKS.md
"""
import os, re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TASKS_FILE = os.path.join(BASE, "GROUP_TASKS.md")
UNITS_DIR  = os.path.join(BASE, "apps/frontend/src/units")
DOCS_DIR   = os.path.join(BASE, "main project.doce")

# ============================================================
# Parse GROUP_TASKS.md
# ============================================================
units = []  # list of dict
current_group = {}

with open(TASKS_FILE, encoding="utf-8") as f:
    for line in f:
        line = line.rstrip()

        # ## กลุ่มที่ 1: บทที่ 1 คำทักทาย... (L1)
        g = re.match(r'^## กลุ่มที่ (\d+): (.+)', line)
        if g:
            current_group = {"num": g.group(1), "title": g.group(2).strip()}
            continue

        # รหัสบทเรียน: lesson-X
        l = re.match(r'.*รหัสบทเรียน:\s*(.+)', line)
        if l:
            current_group["lesson"] = l.group(1).strip()
            continue

        # * [ผู้รับผิดชอบ: อุ้ม] | ยูนิต: ยูนิตย่อย 1.1 | ไฟล์ย่อย: ... | โฟลเดอร์โค้ด: ...
        m = re.match(r'\s+\* \[ผู้รับผิดชอบ: (.+?)\] \| ยูนิต: (.+?) \| ไฟล์ย่อย: (.+?) \| โฟลเดอร์โค้ด: (.+)', line)
        if m:
            units.append({
                "owner":   m.group(1).strip(),
                "unit":    m.group(2).strip(),
                "file":    m.group(3).strip(),
                "folder":  m.group(4).strip(),
                "group_num":   current_group.get("num", "?"),
                "group_title": current_group.get("title", "?"),
                "lesson":      current_group.get("lesson", "?"),
            })

# ============================================================
# Templates
# ============================================================
def jsx_template(u):
    unit_id = u["folder"].replace("apps/frontend/src/units/", "")
    component_name = f"Unit{unit_id.replace('.', '_').replace('/', '_')}"
    # strip leading "บทที่ X " from title for cleaner display
    topic = re.sub(r'^บทที่ \d+ ', '', u["group_title"])
    topic = re.sub(r' \(L\d+\)$', '', topic)
    return f"""\
// ยูนิตย่อย {unit_id} — {u['unit']}
// ผู้รับผิดชอบ: {u['owner']}  |  กลุ่มที่ {u['group_num']}: {topic}
// รหัสบทเรียน: {u['lesson']}

import React, {{ useState }} from 'react';

const {component_name} = () => {{
  const [activeTab, setActiveTab] = useState('vocabulary');

  const tabNames = {{
    vocabulary: 'คำศัพท์',
    grammar: 'ไวยากรณ์',
    exercise: 'แบบฝึกหัด',
    culture: 'วัฒนธรรม'
  }};

  return (
    <div className="unit-container">
      <div className="unit-header">
        <span className="unit-badge">ยูนิต {unit_id}</span>
        <h2>{u['unit']}</h2>
        <p className="unit-owner">ผู้รับผิดชอบ: {u['owner']}</p>
      </div>

      <div className="tab-bar">
        {{['vocabulary', 'grammar', 'exercise', 'culture'].map(tab => (
          <button
            key={{tab}}
            className={{`tab-btn ${{activeTab === tab ? 'active' : ''}}`}}
            onClick={{() => setActiveTab(tab)}}
          >
            {{tabNames[tab]}}
          </button>
        ))}}
      </div>

      <div className="tab-content">
        {{activeTab === 'vocabulary' && (
          <div className="vocabulary-section">
            <p>🚧 เพิ่มคำศัพท์ของยูนิต {unit_id} ที่นี่</p>
          </div>
        )}}
        {{activeTab === 'grammar' && (
          <div className="grammar-section">
            <p>🚧 เพิ่มเนื้อหาไวยากรณ์ของยูนิต {unit_id} ที่นี่</p>
          </div>
        )}}
        {{activeTab === 'exercise' && (
          <div className="exercise-section">
            <p>🚧 เพิ่มแบบฝึกหัดของยูนิต {unit_id} ที่นี่</p>
          </div>
        )}}
        {{activeTab === 'culture' && (
          <div className="culture-section">
            <p>🚧 เพิ่มข้อมูลวัฒนธรรมของยูนิต {unit_id} ที่นี่</p>
          </div>
        )}}
      </div>
    </div>
  );
}};

export default {component_name};
"""

def md_template(u):
    unit_id = u["folder"].replace("apps/frontend/src/units/", "")
    topic = re.sub(r'^บทที่ \d+ ', '', u["group_title"])
    topic = re.sub(r' \(L\d+\)$', '', topic)
    return f"""\
# ยูนิตย่อย {unit_id} — [ชื่อหัวข้อยูนิตย่อย]

**กลุ่มที่ {u['group_num']}**: {topic}  
**รหัสบทเรียน**: {u['lesson']}  
**ผู้รับผิดชอบ**: {u['owner']}  
**สถานะ**: 🔴 ยังไม่เริ่ม

---

## 1. วัตถุประสงค์

> อธิบายว่ายูนิตนี้สอนอะไร ผู้เรียนจะได้อะไรจากยูนิตนี้

---

## 2. คำศัพท์หลัก (Key Vocabulary)

| คำภาษาจีน | พินอิน | ความหมาย | ตัวอย่างประโยค |
|-----------|--------|----------|----------------|
| — | — | — | — |

---

## 3. โครงสร้างไวยากรณ์ (Grammar)

> อธิบายโครงสร้างหลักของยูนิตนี้

---

## 4. แบบฝึกหัด (Exercises)

> เพิ่มแบบฝึกหัดและคำถามที่นี่

---

## 5. วัฒนธรรมและบริบท (Culture Note)

> ข้อมูลวัฒนธรรมจีนที่เกี่ยวข้องกับยูนิตนี้

---

## 6. บันทึกการแก้ไข

| วันที่ | ผู้แก้ไข | รายละเอียด |
|--------|---------|-----------|
| — | {u['owner']} | สร้างไฟล์เริ่มต้น |
"""

# ============================================================
# Create files
# ============================================================
created_jsx = []
created_md  = []

for u in units:
    # --- JSX ---
    jsx_dir  = os.path.join(BASE, u["folder"])
    jsx_path = os.path.join(jsx_dir, "index.jsx")
    os.makedirs(jsx_dir, exist_ok=True)
    if not os.path.exists(jsx_path):
        with open(jsx_path, "w", encoding="utf-8") as f:
            f.write(jsx_template(u))
        created_jsx.append(jsx_path.replace(BASE+"/", ""))
    else:
        print(f"  [SKIP] {jsx_path.replace(BASE+'/', '')} (มีอยู่แล้ว)")

    # --- Markdown ---
    md_name = os.path.basename(u["file"])
    md_path = os.path.join(DOCS_DIR, md_name)
    os.makedirs(DOCS_DIR, exist_ok=True)
    if not os.path.exists(md_path):
        with open(md_path, "w", encoding="utf-8") as f:
            f.write(md_template(u))
        created_md.append(md_path.replace(BASE+"/", ""))
    else:
        print(f"  [SKIP] {md_path.replace(BASE+'/', '')} (มีอยู่แล้ว)")

print(f"\n✅ สร้าง JSX components: {len(created_jsx)} ไฟล์")
for p in created_jsx:
    print(f"   📁 {p}")

print(f"\n✅ สร้าง Markdown docs: {len(created_md)} ไฟล์")
for p in created_md:
    print(f"   📄 {p}")

print(f"\n🎉 เสร็จแล้ว! รวม {len(units)} ยูนิตย่อย")
