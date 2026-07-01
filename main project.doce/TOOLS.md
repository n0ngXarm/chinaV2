# เครื่องมือที่แนะนำ

ไฟล์นี้เป็นรายการเครื่องมือสำหรับทำเว็บไซต์สอนภาษาจีน ตั้งแต่เขียนโค้ด จัดการไฟล์ ใช้ AI ไปจนถึง deploy ขึ้น server

## เครื่องมือหลัก

| งาน | เครื่องมือ | ใช้ทำอะไร |
|---|---|---|
| เขียนโค้ด | VS Code หรือ Cursor | แก้ไข HTML, CSS, JavaScript, React |
| ใช้ AI ช่วยทำงาน | ChatGPT, Claude, GitHub Copilot | ช่วยคิดไอเดีย เขียนโค้ด ตรวจคำอธิบาย สรุปรายงาน |
| เก็บโค้ด | Git + GitHub | เก็บประวัติงาน แชร์โค้ดในกลุ่ม |
| ทำเว็บไซต์พื้นฐาน | HTML, CSS, JavaScript | เหมาะกับเว็บบทเรียนทั่วไป |
| ทำเว็บแบบ component | React + Vite | เหมาะกับเว็บที่มีหลายหน้า เกม หรือ interaction เยอะ |
| ออกแบบภาพ | Canva, Figma, Photopea | ทำรูปประกอบ ปุ่ม แผนผัง หรือ wireframe |
| Deploy | Docker / Docker Compose | รันเว็บไซต์บน Home Server |
| เข้า server | Tailscale + SSH | เชื่อมต่อเข้าเครือข่าย server กลาง |

## แนวทางเลือกเทคโนโลยี

### ตัวเลือกที่ 1: HTML/CSS/JavaScript

เหมาะกับกลุ่มที่ต้องการเว็บง่าย เปิดไฟล์หรือรันผ่าน static server ได้

โครงสร้างตัวอย่าง:

```text
lesson-1/
  index.html
  vocab.html
  grammar.html
  quiz.html
  css/
    style.css
  js/
    app.js
  assets/
    images/
    audio/
```

### ตัวเลือกที่ 2: React + Vite

เหมาะกับกลุ่มที่ต้องการทำเกม แบบทดสอบหลาย state หรือหน้า interactive

คำสั่งเริ่มต้น:

```bash
npm create vite@latest lesson-1 -- --template react
cd lesson-1
npm install
npm run dev
```

คำสั่ง build:

```bash
npm run build
```

## Docker ตัวอย่างสำหรับเว็บ static

สร้างไฟล์ `Dockerfile` ในโปรเจกต์เว็บ:

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

Build และ run:

```bash
docker build -t chinese-lesson-1 .
docker run -d --name chinese-lesson-1 -p 8081:80 --memory=256m --cpus=0.5 chinese-lesson-1
```

## Docker ตัวอย่างสำหรับ Vite/React

สร้างไฟล์ `Dockerfile`:

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

Build และ run:

```bash
docker build -t chinese-lesson-1 .
docker run -d --name chinese-lesson-1 -p 8081:80 --memory=256m --cpus=0.5 chinese-lesson-1
```

## กติกาการใช้เครื่องมือ

- ทุกกลุ่มต้องเก็บ prompt ที่ใช้ถาม AI ไว้ในรายงาน
- โค้ดหรือคำตอบจาก AI ต้องตรวจและแก้ให้ตรงกับเนื้อหาหนังสือ
- ก่อน deploy ต้องตกลง port กับผู้ดูแล server
- ห้ามใช้ port ซ้ำกับกลุ่มอื่น
- Docker container ควรจำกัด CPU และ memory
- ปิดหรือลบ container ที่ไม่ได้ใช้แล้ว

