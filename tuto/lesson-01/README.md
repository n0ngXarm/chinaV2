# Lesson 01: Interactive AI Chinese Learning Platform 🇨🇳✨

แพลตฟอร์มเรียนภาษาจีนออนไลน์บทที่ 1 (Lesson 01) ออกแบบด้วยสไตล์ Oriental Cyber Aesthetic พร้อมระบบ AI ออกเสียงอินเทอร์แอคทีฟ แอนิเมชัน และแบบทดสอบวัดความเข้าใจ

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
lesson-01/
│
├── index.html              # หน้าเว็บหลักของบทเรียน Lesson 01
├── css/
│   ├── style.css           # สไตล์หลักและคอมโพเนนต์ต่างๆ
│   ├── variables.css       # Design Tokens & Color Palette
│   ├── animation.css       # Keyframe Animations & Transitions
│   └── responsive.css      # Media Queries รองรับมือถือและแท็บเล็ต
│
├── js/
│   └── app.js              # ระบบ TTS เสียงภาษาจีน, Sakura Particle, Quiz logic
│
├── assets/
│   ├── mascot.png          # น้อง AI สาว Tutor (พื้นหลังโปร่งใส)
│   ├── hero-bg.png         # ภาพพื้นหลังส่วน Hero
│   ├── lantern.png         # โคมจีนลอยแอนิเมชัน
│   ├── sakura-branch.png   # กิ่งซากุระตกแต่งมุมซ้ายบน
│   ├── bamboo.png          # ไผ่จีนตกแต่งมุม
│   ├── cloud.png           # เมฆจีนลอยแอนิเมชัน
│   └── pattern.png         # ลายพื้นหลัง Opacity 5%
│
├── fonts/
│   ├── Prompt-Regular.ttf  # ฟอนต์ภาษาไทย Prompt Regular
│   ├── Prompt-Medium.ttf   # ฟอนต์ภาษาไทย Prompt Medium
│   └── NotoSansSC-Regular.otf # ฟอนต์ภาษาจีน Noto Sans SC
│
└── README.md               # เอกสารอธิบายรายละเอียดและวิธีใช้งาน
```

---

## ✨ คุณสมบัติเด่น (Features)

1. **Oriental Cyber Aesthetics**:
   - ดีไซน์สวยงามด้วย Glassmorphism, ธีมสีแดงทองจักรพรรดิ์ (Imperial Red & Gold) และความคมชัดระดับพรีเมียม
   - เอฟเฟกต์แอนิเมชันพริ้วไหว: โคมไฟจีนลอย (Floating Lantern), กิ่งซากุระแกว่ง (Swaying Sakura), เมฆจีนเคลื่อนไหว (Drifting Clouds) และกลีบซากุระร่วง (Falling Sakura Petals)

2. **AI Voice TTS Synthesis**:
   - ระบบออกเสียงคำศัพท์และบทสนทนาภาษาจีน (`zh-CN`) ผ่าน Web Speech API ช่วยฝึกฟังและออกเสียง

3. **Interactive Vocabulary Cards**:
   - การ์ดคำศัพท์ 6 คำหลักประจำ Lesson 01 (你好, 谢谢, 再见, 不客气, 对不起, 没关系) พร้อมพินอิน คำอ่าน คำแปล และประโยคตัวอย่าง

4. **Interactive Quiz System**:
   - แบบทดสอบปรนัยวัดความเข้าใจ พร้อมแถบ Progress bar, เอฟเฟกต์เสียงตอบถูก/ผิด (Web Audio API Synthesizer) และหน้าสรุปคะแนน

5. **Responsive Design**:
   - แสดงผลสมบูรณ์แบบบนทุกอุปกรณ์ (Mobile, Tablet, Desktop)

---

## 🚀 วิธีการเปิดใช้งาน (How to Run)

1. เปิดไฟล์ `index.html` บนเว็บเบราว์เซอร์สมัยใหม่ (Google Chrome, Microsoft Edge, Safari, Firefox)
2. หรือใช้ Live Server ใน VS Code เพื่อทดสอบระบบแบบ Local Dev Server

---

© 2026 AI Chinese Academy. All Rights Reserved.
