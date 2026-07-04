# Knight Dragon React Frontend

หน้าเว็บหลักของโปรเจกต์นี้เป็น Node/Vite + React + Tailwind CSS และ build ออกมาให้ nginx เสิร์ฟบนพอร์ต `8101`

ไฟล์หลัก:

- `src/App.jsx` - โครง UI หลักธีม MMORPG Knight Dragon
- `src/main.jsx` - React entry point
- `src/styles.css` - Tailwind directives และ animation CSS
- `tailwind.config.js` - theme, colors, animation names
- `vite.config.js` - Vite build/dev config
- `nginx.conf` - nginx proxy `/api/*` ไป backend

คำสั่งที่ใช้บ่อย:

```bash
npm install
npm run dev
npm run build
```

Docker จะ build frontend ด้วย Node แล้ว copy `dist` เข้า nginx
