# HuaYun React Frontend

Frontend ใช้ React 19, Vite 8, GSAP, Tailwind CSS และ Three.js โดย build จาก source ชุดเดียวเป็น 6 เว็บไซต์:

- Central Hub พอร์ต `8101`: `src/surfaces/central-8101/`
- Group 1, 2, 4 และ 5: surface ตามพอร์ตใน `src/surfaces/` ซึ่งใช้ `src/shared/features/group-portal/` ร่วมกัน
- Group 3 พอร์ต `8104`: `src/surfaces/group-3-8104/`

`src/main.jsx` mount `src/app/SurfaceLoader.jsx`; registry ใน `src/app/surface-registry.js` เลือก surface จาก build argument `VITE_GROUP_ID` หน้าเว็บเรียก API แบบ same-origin ผ่าน nginx `/api/*` เป็นค่าเริ่มต้น จึงใช้งานได้ทั้ง localhost และ IP ของเซิร์ฟเวอร์โดยไม่ต้อง hard-code host

```bash
npm ci
npm run dev
npm run build
VITE_GROUP_ID=3 npm run build
```

Docker Compose เป็นวิธีที่แนะนำสำหรับทดสอบทั้ง 6 เว็บไซต์พร้อม backend และ PostgreSQL
