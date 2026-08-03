# 🛡️ Agent Operating Rules & Guardrails (ข้อบังคับสำหรับ AI Agent)

ไฟล์นี้รวบรวม **กฎเหล็ก (Hard Guardrails)** ป้องกันไม่ให้ AI Agent แก้ไขโค้ดหรือไฟล์ในส่วนที่ไม่ได้รับมอบหมาย เพื่อรักษาเสถียรภาพของโปรเจกต์ **HuaYun China-v2**

---

## 1. 🔒 สิ่งที่ Agent ห้ามแก้ไขเด็ดขาด (Locked & Restricted Paths)

1. **ห้ามแตะหรือบังคับแก้ไฟล์ที่มี Permission Error หรือเป็นของ User/Agent อื่น**
   - หากเจอ `Permission denied` หรือไฟล์ที่เจ้าของเป็น `add000` **ห้ามบังคับแก้ หรือใช้คำสั่งลบ** ให้หยุดและแจ้งผู้ใช้ทันที
2. **ห้ามดัดแปลงไฟล์ Shared Core Infrastructure & Routing โดยไม่ได้รับอนุญาต**
   - `apps/frontend/src/shared/lib/surface-url.js`
   - `apps/frontend/src/shared/hooks/useTheme.js`
   - `apps/frontend/public/theme-init.js`
   - `apps/frontend/nginx.conf`
   - `database/init/001_schema.sql`
   - `docker-compose.yml`
3. **ห้ามรันคำสั่งทำลายล้างข้อมูล Database**
   - ห้ามสั่ง `docker compose down -v` หรือ `DROP DATABASE` โดยไม่มีการ backup และได้รับอนุญาตก่อน
4. **ห้ามใช้ `git add -A` หรือ `git commit` แบบกวาดทุกไฟล์**
   - ห้ามกวาดไฟล์ `untracked` หรือ `staged` ของ Agent อื่น หรือของผู้ใช้เข้า commit
   - ต้องระบุพาธไฟล์ที่แก้ไขอย่างชัดเจน เช่น `git commit -m "..." -- <file1> <file2>` เท่านั้น

---

## 2. ⚠️ ข้อควรระวังในการแก้ไขโค้ด (Code Modification Guardrails)

1. **ห้ามตัดพารามิเตอร์ URL Query (`?theme=dark` หรือ `?theme=light`) ทิ้ง**
   - เมื่อมีการเรียกใช้ `window.history.pushState` หรือ `replaceState` ต้องรักษา `url.search` และ `url.hash` เอาไว้เสมอ
   - ห้ามลบ query params ทิ้งด้วยการ pushPath สั้นๆ เช่น `pushState({}, "", "/hsk2/")` 
2. **ห้ามดัดแปลงสโคปนอกเหนือจากสิ่งที่ User สั่ง (No Scope Creep)**
   - หากได้รับคำสั่งให้แก้เฉพาะ `group-1-8102` **ห้ามไปแตะกลุ่มอื่น (`group-2` ถึง `group-5` หรือ `central`)**
   - หากสั่งแก้เฉพาะส่วน Vocabulary **ห้ามลบหรือเปลี่ยนโครงสร้าง Dialogue หรือ Grammar ที่ทำงานอยู่แล้ว**
3. **ตรวจสอบ `git status` ก่อนเริ่มงานทุกครั้ง**
   - ดำเนินการตรวจสอบ `git status` เสมอ เพื่อดูว่ามีไฟล์ของ Agent อื่นกำลังทำงานค้างอยู่หรือไม่ ห้ามลบหรือเขียนทับไฟล์เหล่านั้น
4. **ระวัง CSS Reveal / Opacity Keyframes**
   - ตรวจสอบ `opacity`, `transform` และ `animation` ก่อนแก้ CSS เสมอ ป้องกันปัญหาเนื้อหาหน้าเว็บกลายเป็น `opacity: 0` หรือจมหาย

---

## 3. 🎯 ขอบเขตงานที่อนุญาตให้แก้ไข (Pre-Approved / Allowed Scope)

- [x] แก้ไข UI components ใน Surface ที่ระบุชัดเจน (เช่น `group-1-8102`)
- [x] แยกส่วนประกอบย่อยลงในไดเรกทอรี `sub/` (เช่น `sub/vocabulary/`, `sub/dialogue/`, `sub/grammar/`)
- [x] รันคำสั่ง Build (`cd apps/frontend && npm run build`) เพื่อตรวจสอบว่าโค้ดไม่มี Syntax/Import Error
- [x] Rebuild เฉพาะ Docker Container ของ Surface ที่แก้ไข (เช่น `docker compose up -d --build --no-deps group1-frontend`)

---

## 4. ✅ การตรวจสอบก่อนส่งงาน (Verification Gate)

1. **Frontend Build Gate:** ต้องรัน `npm run build` ใน `apps/frontend` ให้ผ่าน Clean Exit (0 Errors)
2. **Commit Isolation:** ใช้ `git commit` โดยระบุเฉพาะไฟล์ที่แก้ไขจริงเท่านั้น
3. **Clear Summary:** สรุปการเปลี่ยนแปลงอย่างกระชับ ชัดเจน และเป็นภาษาไทย
