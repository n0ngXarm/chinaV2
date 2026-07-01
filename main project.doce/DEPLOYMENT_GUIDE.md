# Deployment Guide: Home Server ผ่าน Tailscale และ Docker

คู่มือนี้สำหรับตัวแทนกลุ่ม 1 คนที่รับผิดชอบ deploy เว็บไซต์ขึ้น Home Server กลาง

## ก่อนขอสิทธิ์เข้า server

- ติดตั้ง Tailscale จากเว็บไซต์ `tailscale.com`
- สมัครบัญชี Tailscale ให้เรียบร้อย
- เตรียมชื่อ-นามสกุล และอีเมลที่ใช้สมัคร Tailscale
- เตรียมโปรเจกต์เว็บให้รันได้ในเครื่องตัวเองก่อน
- เตรียม Dockerfile หรือ docker-compose.yml

## ขั้นตอนขอสิทธิ์

1. ตัวแทนกลุ่มส่งชื่อ-นามสกุลและอีเมล Tailscale ให้อาร์ม
2. รออาร์มเพิ่มชื่อเข้าเครือข่าย Tailscale ของ server
3. กดยืนยัน invite ในอีเมล
4. เปิด Tailscale และตรวจว่าเชื่อมต่อสำเร็จ
5. ขอ username/password หรือ SSH key จากอาร์ม
6. SSH เข้า server:

```bash
ssh user@100.87.39.1
```

## ข้อกำหนดก่อน deploy

- ต้องตกลง port กับอาร์มก่อน เช่น `8081`, `8082`, `8083`
- ห้ามใช้ port ซ้ำกับกลุ่มอื่น
- จำกัด resource ของ container ทุกครั้ง
- ตั้งชื่อ container ให้ชัดเจน เช่น `chinese-lesson-1`

## Deploy ด้วย Docker

ตัวอย่างสำหรับเว็บ static หรือ React ที่ build แล้ว:

```bash
docker build -t chinese-lesson-1 .
docker run -d \
  --name chinese-lesson-1 \
  -p 8081:80 \
  --memory=256m \
  --cpus=0.5 \
  chinese-lesson-1
```

ตรวจ container:

```bash
docker ps
```

ดู log:

```bash
docker logs chinese-lesson-1
```

หยุด container:

```bash
docker stop chinese-lesson-1
```

ลบ container:

```bash
docker rm chinese-lesson-1
```

## Deploy ด้วย Docker Compose

ตัวอย่าง `docker-compose.yml`:

```yaml
services:
  chinese-lesson-1:
    build: .
    container_name: chinese-lesson-1
    ports:
      - "8081:80"
    mem_limit: 256m
    cpus: 0.5
    restart: unless-stopped
```

คำสั่ง run:

```bash
docker compose up -d --build
```

คำสั่งหยุด:

```bash
docker compose down
```

## ตรวจเว็บหลัง deploy

ถ้าอยู่ในเครือข่าย Tailscale เดียวกัน เปิดเว็บที่:

```text
http://100.87.39.1:PORT
```

ตัวอย่าง:

```text
http://100.87.39.1:8081
```

## ข้อควรระวัง

- อย่า deploy ทับ port ของกลุ่มอื่น
- อย่า run container หลายตัวโดยไม่จำเป็น
- อย่าให้ container ใช้ memory/CPU เกินที่ตกลงไว้
- ก่อนส่งงานให้ถ่าย screenshot หน้าเว็บและหน้า deploy เก็บไว้

