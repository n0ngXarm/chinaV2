import React, { useEffect, useRef, useState, useTransition } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

// Speech Synthesis Helper
function speakChinese(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

// ----------------------------------------------------------------------
// 1. Three.js Interactive 3D Hero Emblem Component
// ----------------------------------------------------------------------
function Unit1ThreeHero() {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    const scene = new THREE.Scene();

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffdfa9, 2.5);
    dirLight.position.set(3, 4, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xb99a65, 3, 10);
    pointLight.position.set(-3, -2, 3);
    scene.add(pointLight);

    // Create 3D Medallion Mesh
    const medallionGroup = new THREE.Group();

    // Base Medallion Cylinder (Jade/Gold Medallion)
    const medalGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.22, 64);
    const medalMat = new THREE.MeshStandardMaterial({
      color: 0x86693b,
      roughness: 0.35,
      metalness: 0.75,
    });
    const medalMesh = new THREE.Mesh(medalGeo, medalMat);
    medalMesh.rotation.x = Math.PI / 2;
    medalMesh.castShadow = true;
    medallionGroup.add(medalMesh);

    // Inner Ring Frame
    const ringGeo = new THREE.TorusGeometry(1.28, 0.05, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xe6ca94,
      roughness: 0.2,
      metalness: 0.9,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    medallionGroup.add(ringMesh);

    // Canvas Texture for Chinese Text "你好"
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Canvas Background & Gold Ring
    ctx.fillStyle = "#faf7f1";
    ctx.beginPath();
    ctx.arc(256, 256, 240, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#b99a65";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 256, 220, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#2b241c";
    ctx.font = 'bold 160px "Noto Serif SC", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("你好", 256, 230);

    ctx.fillStyle = "#86693b";
    ctx.font = '600 36px "Prompt", sans-serif';
    ctx.fillText("UNIT 1 · HSK 1", 256, 350);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const faceGeo = new THREE.CircleGeometry(1.22, 64);
    const faceMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.4,
    });

    const frontFace = new THREE.Mesh(faceGeo, faceMat);
    frontFace.position.z = 0.115;
    medallionGroup.add(frontFace);

    const backFace = frontFace.clone();
    backFace.position.z = -0.115;
    backFace.rotation.y = Math.PI;
    medallionGroup.add(backFace);

    // Particles Atmosphere
    const particleCount = 40;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 6;
      particlePositions[i + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i + 2] = (Math.random() - 0.5) * 4;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xb99a65,
      size: 0.04,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    scene.add(medallionGroup);
    setLoading(false);

    // Mouse Interaction Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      mouseX = x / (rect.width / 2);
      mouseY = y / (rect.height / 2);
    };

    container.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Floating wave animation
      medallionGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.12;

      // Mouse tilt reaction
      targetRotationY = mouseX * 0.6 + Math.sin(elapsedTime * 0.8) * 0.25;
      targetRotationX = mouseY * 0.4;

      medallionGroup.rotation.y += (targetRotationY - medallionGroup.rotation.y) * 0.05;
      medallionGroup.rotation.x += (targetRotationX - medallionGroup.rotation.x) * 0.05;

      particles.rotation.y = elapsedTime * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-[#b99a65]/20 bg-gradient-to-b from-[#fffdf9] to-[#f4ecd9] shadow-sm">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-[#7c7264]">
          <i className="fas fa-spinner fa-spin mr-2 text-[#b99a65]"></i> กำลังโหลด 3D Emblem...
        </div>
      )}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-3 right-4 text-[11px] tracking-wider text-[#86693b]/70">
        <i className="fas fa-hand-pointer mr-1"></i> เลื่อนเมาส์เพื่อหมุนตรา 3D
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 2. Unit 1 Content Data Definition
// ----------------------------------------------------------------------
const UNIT1_SUBUNITS = [
  {
    id: "1.1",
    title: "ยูนิตย่อย 1.1: คำทักทายพื้นฐาน",
    owner: "พงศ์เทพ ลุงหย่า (อุ้ม)",
    role: "Content Owner",
    desc: "เรียนรู้คำว่า 你好 (สวัสดี), 您好 (สวัสดีรูปสุภาพ) และการทักทายในชีวิตประจำวัน",
  },
  {
    id: "1.2",
    title: "ยูนิตย่อย 1.2: คำขอบคุณและคำขอโทษ",
    owner: "ภัทรดนัย แก้วจัน (พี)",
    role: "Developer",
    desc: "เรียนรู้คำว่า 谢谢 (ขอบคุณ), 不客气 (ยินดี/ไม่เป็นไร) และ 对不起 (ขอโทษ)",
  },
  {
    id: "1.3",
    title: "ยูนิตย่อย 1.3: ระบบพินอินและวรรณยุกต์ 4 เสียง",
    owner: "เสกสรรณ์ ชายกวินภพ (แอด)",
    role: "QA",
    desc: "ฝึกออกเสียงวรรณยุกต์ 1 (声), 2 (声), 3 (声), 4 (声) ของภาษาจีนให้ถูกต้อง",
  },
];

const UNIT1_VOCAB = [
  { char: "你好", pinyin: "nǐ hǎo", meaning: "สวัสดี", level: "HSK1", tone: "3-3 Tone", note: "คำทักทายทั่วไปสำหรับเพื่อนหรือรุ่นเดียวกัน" },
  { char: "您好", pinyin: "nín hǎo", meaning: "สวัสดี (สุภาพ)", level: "HSK1", tone: "2-3 Tone", note: "ใช้ทักทายผู้ใหญ่ ครู หรือผู้ที่เราให้ความเคารพ" },
  { char: "早上好", pinyin: "zǎoshang hǎo", meaning: "อรุณสวัสดิ์ / สวัสดีตอนเช้า", level: "HSK1", tone: "3-0-3 Tone", note: "ใช้ทักทายช่วงเช้า" },
  { char: "晚安", pinyin: "wǎn'ān", meaning: "ราตรีสวัสดิ์", level: "HSK1", tone: "3-1 Tone", note: "อวยพรก่อนนอน" },
  { char: "谢谢", pinyin: "xièxie", meaning: "ขอบคุณ", level: "HSK1", tone: "4-0 Tone", note: "แสดงความขอบคุณ" },
  { char: "不客气", pinyin: "bú kèqi", meaning: "ไม่เป็นไร / ด้วยความยินดี", level: "HSK1", tone: "2-4-0 Tone", note: "ตอบรับคำขอบคุณ 谢谢" },
  { char: "再见", pinyin: "zàijiàn", meaning: "แล้วพบกันใหม่ / ลาก่อน", level: "HSK1", tone: "4-4 Tone", note: "คำบอกลา ความหมายตรงตัวคือ พบกันอีกครั้ง" },
  { char: "对不起", pinyin: "duìbuqǐ", meaning: "ขอโทษ", level: "HSK1", tone: "4-0-3 Tone", note: "แสดงความเสียใจหรือขออภัย" },
  { char: "没关系", pinyin: "méi guānxi", meaning: "ไม่เป็นไร (ให้อภัย)", level: "HSK1", tone: "2-1-0 Tone", note: "ตอบรับคำขอโทษ 对不起" },
];

const UNIT1_GRAMMAR = [
  {
    title: "1. การเปรียบเทียบ 你好 (nǐ hǎo) กับ 您好 (nín hǎo)",
    summary: "ตัวอักษร 您 เกิดจาก 你 (คุณ) + 心 (หัวใจ) สื่อถึงการใส่หัวใจและความเคารพเข้าไป",
    examples: [
      { zh: "你好！", py: "nǐ hǎo!", th: "สวัสดี! (ทักเพื่อน/คนรุ่นเดียวกัน)" },
      { zh: "老师，您好！", py: "lǎoshī, nín hǎo!", th: "คุณครูครับ/ค่ะ สวัสดีครับ/ค่ะ (ทักผู้ใหญ่)" },
    ],
  },
  {
    title: "2. กฎการเปลี่ยนเสียงวรรณยุกต์ของ 你好 (Tone Change Rule)",
    summary: "เมื่อเสียง 3 สองตัวมาเจอกัน (3 + 3) เสียงแรกจะเปลี่ยนออกเสียงเป็นเสียง 2 (2 + 3)",
    examples: [
      { zh: "你好 (nǐ + hǎo)", py: "ออกเสียงจริงเป็น: ní hǎo", th: "เสียง 3 เปลี่ยนเป็นเสียง 2 เพื่อความลื่นไหล" },
    ],
  },
  {
    title: "3. คำตอบรับมารยาท: 不客气 และ 没关系",
    summary: "แยกการใช้งานตามบริบท ขอบคุณ หรือ ขอโทษ",
    examples: [
      { zh: "A: 谢谢你！ -> B: 不客气！", py: "xièxie nǐ! -> bú kèqi!", th: "ขอบคุณ -> ด้วยความยินดี (ไม่เกรงใจ)" },
      { zh: "A: 对不起！ -> B: 没关系！", py: "duìbuqǐ! -> méi guānxi!", th: "ขอโทษ -> ไม่เป็นไร (ไม่ติดใจ)" },
    ],
  },
];

const UNIT1_DIALOGUES = [
  {
    scene: "ฉากที่ 1: การพบกันและทักทายหน้าชั้นเรียน",
    speakerA: "小明 (เสี่ยวหมิง)",
    speakerB: "王老师 (คุณครูหวัง)",
    lines: [
      { speaker: "A", zh: "王老师，您好！", py: "Wáng lǎoshī, nín hǎo!", th: "คุณครูหวัง สวัสดีครับ!" },
      { speaker: "B", zh: "你好，小明！", py: "Nǐ hǎo, Xiǎomíng!", th: "สวัสดี เสี่ยวหมิง!" },
    ],
  },
  {
    scene: "ฉากที่ 2: การแสดงความขอบคุณและตอบรับ",
    speakerA: "大卫 (เดวิด)",
    speakerB: "玛丽 (แมรี่)",
    lines: [
      { speaker: "A", zh: "谢谢你的วิชา!", py: "Xièxie nǐ de bāngzhù!", th: "ขอบคุณสำหรับความช่วยเหลือของคุณนะ!" },
      { speaker: "B", zh: "不客气！再见！", py: "Bú kèqi! Zàijiàn!", th: "ด้วยความยินดีจ้า! แล้วพบกันใหม่นะ!" },
      { speaker: "A", zh: "再见！", py: "Zàijiàn!", th: "แล้วพบกันใหม่!" },
    ],
  },
];

const UNIT1_PINYIN_TONES = [
  { tone: "1", symbol: "ā (第一声)", name: "เสียงที่ 1: เสียงสูงยาว (High level)", desc: "ออกเสียงสูงระดับ 5 เสียงเรียบสม่ำเสมอ เช่น mā (妈 แม่)" },
  { tone: "2", symbol: "á (第二声)", name: "เสียงที่ 2: เสียงขึ้นสูง (Rising tone)", desc: "ออกเสียงไต่ระดับจาก 3 ขึ้นไป 5 คล้ายเสียงจัตวาในภาษาไทย เช่น má (麻 ชา)" },
  { tone: "3", symbol: "ǎ (第三声)", name: "เสียงที่ 3: เสียงกดต่ำแล้วขึ้น (Falling-rising)", desc: "ออกเสียงกดต่ำระดับ 2 ลง 1 แล้วขึ้น 4 คล้ายเสียงเอกผสมจัตวา เช่น mǎ (马 马)" },
  { tone: "4", symbol: "à (第四声)", name: "เสียงที่ 4: เสียงตกกระแทก (High-falling)", desc: "ออกเสียงกระแทกลงจากระดับ 5 ลง 1 คล้ายเสียงโทในภาษาไทย เช่น mà (骂 ด่า)" },
];

const UNIT1_QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "คำว่า '你好' (nǐ hǎo) มีความหมายตรงกับภาษาไทยว่าอย่างไร?",
    options: ["ขอบคุณ", "สวัสดี", "ขอโทษ", "ลาก่อน"],
    answer: "สวัสดี",
    explanation: "你好 (nǐ hǎo) คือคำทักทายพื้นฐาน แปลว่า สวัสดี",
  },
  {
    id: 2,
    question: "เมื่อมีคนพูดว่า '谢谢' (xièxie) ควรตอบรับด้วยคำใด?",
    options: ["对不起", "没关系", "不客气", "再见"],
    answer: "不客气",
    explanation: "เมื่อมีคนขอบคุณ (谢谢) ควรตอบกลับด้วย 不客气 (ยินดี / ไม่เป็นไร)",
  },
  {
    id: 3,
    question: "เมื่อมีคนพูดว่า '对不起' (duìbuqǐ) ควรตอบกลับด้วยคำใด?",
    options: ["没关系", "谢谢", "您好", "再见"],
    answer: "没关系",
    explanation: "เมื่อมีคนขอโทษ (对不起) ควรตอบกลับด้วย 没关系 (ไม่เป็นไร)",
  },
  {
    id: 4,
    question: "คำว่า '您好' (nín hǎo) ต่างจาก '你好' (nǐ hǎo) อย่างไร?",
    options: [
      "ใช้สำหรับทักทายตอนกลางคืนเท่านั้น",
      "ใช้ทักทายผู้ใหญ่หรือบุคคลที่ต้องการแสดงความเคารพ",
      "ใช้เฉพาะในตัวหนังสือทางการ",
      "ไม่มีความแตกต่างกัน",
    ],
    answer: "ใช้ทักทายผู้ใหญ่หรือบุคคลที่ต้องการแสดงความเคารพ",
    explanation: "您 (nín) มีตัวอักษร 心 (หัวใจ) ด้านล่าง สื่อถึงความนอบน้อมเคารพ",
  },
];

// ----------------------------------------------------------------------
// 3. Main Unit 1 Component with GSAP Animations & Interactive Design
// ----------------------------------------------------------------------
export default function Unit1Page(props) {
  const { onBack, onProgressUpdate, onToast } = props;

  const [activeTab, setActiveTab] = useState("vocab");
  const [selectedSubUnit, setSelectedSubUnit] = useState("1.1");
  const [flippedCards, setFlippedCards] = useState({});

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // GSAP Refs
  const headerRef = useRef(null);
  const cardsGridRef = useRef(null);
  const tabContentRef = useRef(null);

  // GSAP Entrance Animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    if (headerRef.current) {
      gsap.from(headerRef.current, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: "power1.out",
      });
    }
  }, []);

  // GSAP Tab Content Transition
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    if (tabContentRef.current) {
      gsap.fromTo(
        tabContentRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power1.out" }
      );
    }
  }, [activeTab, selectedSubUnit]);

  // Card Stagger Animation when viewing Vocabulary
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    if (activeTab === "vocab" && cardsGridRef.current) {
      const children = cardsGridRef.current.children;
      if (children.length > 0) {
        gsap.fromTo(
          children,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "power1.out" }
        );
      }
    }
  }, [activeTab]);

  const toggleCardFlip = (char) => {
    setFlippedCards((prev) => ({ ...prev, [char]: !prev[char] }));
  };

  const handleQuizSelect = (qId, option) => {
    if (quizSubmitted) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const handleQuizSubmit = () => {
    let score = 0;
    UNIT1_QUIZ_QUESTIONS.forEach((q) => {
      if (quizAnswers[q.id] === q.answer) score += 1;
    });
    setQuizScore(score);
    setQuizSubmitted(true);

    if (onProgressUpdate) {
      onProgressUpdate(1, true);
    }
    if (onToast) {
      onToast(`ประเมินผลยูนิต 1 สำเร็จ! ได้คะแนน ${score}/${UNIT1_QUIZ_QUESTIONS.length}`);
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  return (
    <div className="min-h-screen bg-[#faf7f1] text-[#2b241c] selection:bg-[#b99a65]/20 selection:text-[#2b241c] px-4 py-8 sm:px-8 lg:px-16 font-sans">
      <div className="mx-auto max-w-6xl">
        {/* Navigation & Back Button */}
        {onBack && (
          <button
            onClick={onBack}
            className="group mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e7dfd0] bg-[#fffdf9] px-4 py-2 text-xs font-semibold text-[#7c7264] transition-all hover:border-[#b99a65] hover:text-[#b99a65] shadow-xs"
          >
            <i className="fas fa-arrow-left transition-transform group-hover:-translate-x-1"></i>
            กลับสู่แดชบอร์ดบทเรียน
          </button>
        )}

        {/* Header Section */}
        <header ref={headerRef} className="mb-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3 lg:max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#b99a65]/30 bg-[#b99a65]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#86693b]">
                <i className="fas fa-bookmark text-[10px]"></i> กลุ่มที่ 1 · HSK 1 LESSON 1
              </div>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-[#2b241c] sm:text-5xl">
                ยูนิต 1: 你好 <span className="font-sans text-2xl font-light text-[#7c7264]sm:text-3xl">(การทักทายและแนะนำตัว)</span>
              </h1>
              <p className="text-sm leading-relaxed text-[#7c7264] sm:text-base">
                ปูพื้นฐานการทักทาย มารยาทในการสื่อสาร และระบบพินอินพร้อมวรรณยุกต์ 4 เสียง ออกแบบด้วยแนวคิด Quiet Luxury และสอดแทรกปฏิสัมพันธ์ 3D Interactive & GSAP Motion
              </p>

              {/* Members Responsibilities Badge */}
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-[#7c7264]">ทีมผู้รับผิดชอบ:</span>
                <span className="rounded border border-[#e7dfd0] bg-[#fffdf9] px-2.5 py-1 text-[#2b241c]">
                  👑 อุ้ม (Content)
                </span>
                <span className="rounded border border-[#e7dfd0] bg-[#fffdf9] px-2.5 py-1 text-[#2b241c]">
                  💻 พี (Developer)
                </span>
                <span className="rounded border border-[#e7dfd0] bg-[#fffdf9] px-2.5 py-1 text-[#2b241c]">
                  🧪 แอด (QA)
                </span>
              </div>
            </div>

            {/* 3D Hero Emblem */}
            <div className="w-full lg:w-[360px] shrink-0">
              <Unit1ThreeHero />
            </div>
          </div>
        </header>

        {/* Sub-Units Selector Cards */}
        <section className="mb-10">
          <div className="mb-3 text-xs uppercase tracking-widest text-[#7c7264] font-semibold">
            เลือกระบุยูนิตย่อย (SUB-UNITS):
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {UNIT1_SUBUNITS.map((sub) => {
              const active = selectedSubUnit === sub.id;
              return (
                <div
                  key={sub.id}
                  onClick={() => setSelectedSubUnit(sub.id)}
                  className={`group relative cursor-pointer rounded-xl border p-4 transition-all duration-300 ${
                    active
                      ? "border-[#b99a65] bg-[#fffdf9] shadow-md ring-1 ring-[#b99a65]/30"
                      : "border-[#e7dfd0] bg-[#fffdf9]/70 hover:border-[#b99a65]/50 hover:bg-[#fffdf9]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        active ? "bg-[#86693b] text-[#fdfbf6]" : "bg-[#f2ecdd] text-[#7c7264]"
                      }`}
                    >
                      ยูนิต {sub.id}
                    </span>
                    <span className="text-[11px] text-[#7c7264]">{sub.owner}</span>
                  </div>
                  <h3 className="font-serif text-base font-medium text-[#2b241c] mb-1 group-hover:text-[#86693b]">
                    {sub.title}
                  </h3>
                  <p className="text-xs text-[#7c7264] line-clamp-2 leading-relaxed">{sub.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Navigation Tabs (Mode Switcher) */}
        <div className="mb-8 flex border-b border-[#e7dfd0] overflow-x-auto scrollbar-none gap-2 sm:gap-6">
          {[
            { id: "vocab", label: "คำศัพท์น่ารู้", icon: "fa-book-open", count: UNIT1_VOCAB.length },
            { id: "grammar", label: "จุดเน้นไวยากรณ์", icon: "fa-lightbulb", count: UNIT1_GRAMMAR.length },
            { id: "dialogue", label: "บทสนทนาตัวอย่าง", icon: "fa-[#86693b] fa-comments", count: UNIT1_DIALOGUES.length },
            { id: "pinyin", label: "วรรณยุกต์ 4 เสียง", icon: "fa-music", count: "Pinyin" },
            { id: "quiz", label: "แบบทดสอบประเมิน", icon: "fa-feather-pointed", count: "Quiz" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex cursor-pointer items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-all whitespace-nowrap ${
                  active
                    ? "border-[#b99a65] text-[#86693b] font-semibold"
                    : "border-transparent text-[#7c7264] hover:text-[#2b241c]"
                }`}
              >
                <i className={`fas ${tab.icon} ${active ? "text-[#b99a65]" : "text-[#7c7264]/70"}`}></i>
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.2 text-[10px] ${
                    active ? "bg-[#86693b] text-[#fdfbf6]" : "bg-[#f2ecdd] text-[#7c7264]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Content Area */}
        <main ref={tabContentRef}>
          {/* TAB 1: VOCABULARY */}
          {activeTab === "vocab" && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs text-[#7c7264]">
                  💡 คลิกที่การ์ดคำศัพท์เพื่อพลิกดูคำอธิบาย หรือกดปุ่มลำโพงเพื่อฟังเสียงออกเสียงภาษาจีน
                </p>
              </div>

              <div ref={cardsGridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {UNIT1_VOCAB.map((item) => {
                  const isFlipped = flippedCards[item.char];
                  return (
                    <div
                      key={item.char}
                      onClick={() => toggleCardFlip(item.char)}
                      className="group relative h-[190px] cursor-pointer perspective-1000"
                    >
                      <div
                        className={`relative h-full w-full rounded-xl border border-[#e7dfd0] bg-[#fffdf9] p-5 shadow-xs transition-all duration-500 transform-style-3d ${
                          isFlipped ? "rotate-y-180 border-[#b99a65] bg-[#fffdf9]" : "hover:border-[#b99a65]/60 hover:shadow-sm"
                        }`}
                      >
                        {/* FRONT FACE */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-5 backface-hidden">
                          <span className="absolute top-3 right-3 rounded bg-[#f2ecdd] px-2 py-0.5 text-[10px] font-semibold text-[#86693b]">
                            {item.level}
                          </span>
                          <span className="font-serif text-4xl font-bold text-[#2b241c] mb-1">
                            {item.char}
                          </span>
                          <span className="text-sm font-medium text-[#b99a65] mb-3">
                            {item.pinyin}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakChinese(item.char);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#b99a65]/40 bg-[#b99a65]/10 px-3 py-1 text-xs font-medium text-[#86693b] transition-all hover:bg-[#86693b] hover:text-[#fdfbf6]"
                          >
                            <i className="fas fa-volume-high"></i> ฟังเสียง
                          </button>
                          <span className="absolute bottom-2 text-[10px] text-[#7c7264]/60">
                            แตะเพื่อพลิกดูความหมาย
                          </span>
                        </div>

                        {/* BACK FACE */}
                        <div className="absolute inset-0 flex flex-col justify-between p-5 rotate-y-180 backface-hidden bg-[#fffdf9]">
                          <div className="flex items-center justify-between border-b border-[#e7dfd0] pb-2">
                            <span className="font-serif text-lg font-bold text-[#86693b]">
                              {item.char}
                            </span>
                            <span className="text-xs text-[#7c7264]">{item.pinyin}</span>
                          </div>
                          <div className="my-auto text-center">
                            <span className="text-xs uppercase tracking-wider text-[#7c7264] block mb-1">ความหมาย</span>
                            <span className="text-base font-semibold text-[#2b241c]">
                              {item.meaning}
                            </span>
                            <p className="mt-2 text-[11px] text-[#7c7264] italic">
                              "{item.note}"
                            </p>
                          </div>
                          <span className="text-center text-[10px] text-[#7c7264]/60">
                            แตะเพื่อกลับหน้าหลัก
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: GRAMMAR */}
          {activeTab === "grammar" && (
            <div className="space-y-6 max-w-4xl">
              {UNIT1_GRAMMAR.map((g, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#e7dfd0] bg-[#fffdf9] p-6 shadow-xs"
                >
                  <h3 className="font-serif text-xl font-medium text-[#2b241c] mb-2 flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#b99a65]/20 text-xs font-bold text-[#86693b]">
                      {idx + 1}
                    </span>
                    {g.title}
                  </h3>
                  <p className="text-sm text-[#7c7264] mb-4 leading-relaxed pl-9">
                    {g.summary}
                  </p>

                  <div className="pl-9 space-y-2">
                    <div className="text-xs font-semibold text-[#86693b] uppercase tracking-wider">
                      ตัวอย่างประโยคและบริบทการใช้งาน:
                    </div>
                    {g.examples.map((ex, exIdx) => (
                      <div
                        key={exIdx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border border-[#e7dfd0]/70 bg-[#faf7f1] p-3 text-sm"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-serif text-lg font-bold text-[#2b241c]">
                            {ex.zh}
                          </span>
                          <span className="text-xs font-medium text-[#b99a65]">{ex.py}</span>
                        </div>
                        <span className="text-xs text-[#7c7264] mt-1 sm:mt-0">{ex.th}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: DIALOGUES */}
          {activeTab === "dialogue" && (
            <div className="space-y-8 max-w-3xl">
              {UNIT1_DIALOGUES.map((d, dIdx) => (
                <div
                  key={dIdx}
                  className="rounded-xl border border-[#e7dfd0] bg-[#fffdf9] p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between border-b border-[#e7dfd0] pb-3 mb-4">
                    <h3 className="font-serif text-lg font-medium text-[#86693b]">{d.scene}</h3>
                    <span className="text-xs text-[#7c7264]">
                      {d.speakerA} & {d.speakerB}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {d.lines.map((line, lIdx) => (
                      <div
                        key={lIdx}
                        className={`flex gap-3 ${line.speaker === "A" ? "justify-start" : "justify-end"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl p-4 ${
                            line.speaker === "A"
                              ? "bg-[#faf7f1] border border-[#e7dfd0] rounded-tl-none"
                              : "bg-[#86693b]/10 border border-[#b99a65]/30 rounded-tr-none"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4 mb-1">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#86693b]">
                              {line.speaker === "A" ? d.speakerA : d.speakerB}
                            </span>
                            <button
                              type="button"
                              onClick={() => speakChinese(line.zh)}
                              className="text-xs text-[#b99a65] hover:text-[#86693b] cursor-pointer"
                              title="ฟังเสียงประโยคนี้"
                            >
                              <i className="fas fa-volume-high"></i>
                            </button>
                          </div>
                          <div className="font-serif text-xl font-bold text-[#2b241c] mb-0.5">
                            {line.zh}
                          </div>
                          <div className="text-xs font-medium text-[#b99a65] mb-1">
                            {line.py}
                          </div>
                          <div className="text-xs text-[#7c7264]">{line.th}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: PINYIN TONES */}
          {activeTab === "pinyin" && (
            <div className="space-y-6 max-w-4xl">
              <div className="rounded-xl border border-[#b99a65]/30 bg-[#fffdf9] p-6 shadow-xs">
                <h3 className="font-serif text-xl font-medium text-[#2b241c] mb-2">
                  ระบบเสียงวรรณยุกต์ภาษาจีน 4 เสียง (四声 - Sì shēng)
                </h3>
                <p className="text-sm text-[#7c7264] leading-relaxed mb-6">
                  วรรณยุกต์ในภาษาจีนช่วยเปลี่ยนความหมายของคำอย่างสิ้นเชิง การฝึกออกเสียงทั้ง 4 เสียงให้แม่นยำจึงเป็นพื้นฐานสำคัญที่สุดในยูนิตที่ 1
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {UNIT1_PINYIN_TONES.map((pt, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-[#e7dfd0] bg-[#faf7f1] p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif text-2xl font-bold text-[#86693b]">
                            {pt.symbol}
                          </span>
                          <span className="text-xs font-bold text-[#2b241c] uppercase tracking-wider">
                            Tone {pt.tone}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#2b241c] mb-1">{pt.name}</h4>
                        <p className="text-xs text-[#7c7264] leading-relaxed">{pt.desc}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakChinese(pt.symbol.split(" ")[0])}
                        className="mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#b99a65]/40 bg-[#fffdf9] py-1.5 text-xs font-medium text-[#86693b] hover:bg-[#86693b] hover:text-[#fdfbf6] transition-all"
                      >
                        <i className="fas fa-volume-high"></i> ลองฟังเสียงตัวอย่าง
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: QUIZ */}
          {activeTab === "quiz" && (
            <div className="max-w-2xl mx-auto rounded-xl border border-[#e7dfd0] bg-[#fffdf9] p-6 shadow-xs">
              <div className="border-b border-[#e7dfd0] pb-4 mb-6 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-[#86693b]">
                  QUIZ EVALUATION
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#2b241c] mt-1">
                  แบบทดสอบประเมินผล ยูนิตที่ 1
                </h3>
                <p className="text-xs text-[#7c7264] mt-1">
                  เลือกคำตอบที่ถูกต้องเพื่อวัดความเข้าใจในคำศัพท์ ไวยากรณ์ และมารยาท
                </p>
              </div>

              {!quizSubmitted ? (
                <div className="space-y-6">
                  {UNIT1_QUIZ_QUESTIONS.map((q, qIndex) => (
                    <div key={q.id} className="rounded-lg border border-[#e7dfd0]/80 p-4 bg-[#faf7f1]">
                      <div className="font-medium text-sm text-[#2b241c] mb-3">
                        {qIndex + 1}. {q.question}
                      </div>
                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const isSelected = quizAnswers[q.id] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleQuizSelect(q.id, opt)}
                              className={`w-full text-left px-4 py-2.5 rounded-md text-xs font-medium cursor-pointer transition-all border ${
                                isSelected
                                  ? "border-[#b99a65] bg-[#86693b] text-[#fdfbf6]"
                                  : "border-[#e7dfd0] bg-[#fffdf9] text-[#2b241c] hover:border-[#b99a65]/50"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(quizAnswers).length < UNIT1_QUIZ_QUESTIONS.length}
                    className="w-full py-3 rounded-lg bg-[#86693b] text-[#fdfbf6] font-medium text-sm cursor-pointer hover:bg-[#6c542f] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs"
                  >
                    ส่งแบบทดสอบประเมินผล
                  </button>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#86693b]/15 text-[#86693b] text-3xl font-serif">
                    {quizScore} / {UNIT1_QUIZ_QUESTIONS.length}
                  </div>
                  <h4 className="font-serif text-2xl font-medium text-[#2b241c]">
                    {quizScore === UNIT1_QUIZ_QUESTIONS.length
                      ? "ยอดเยี่ยมมาก! ได้คะแนนเต็ม 💯"
                      : "ทำได้ดีมาก! ลองทบทวนเพิ่มเติมได้เสมอ"}
                  </h4>
                  <p className="text-xs text-[#7c7264] max-w-md mx-auto">
                    ผลการทดสอบได้รับการบันทึกเข้าสู่ระบบเรียบร้อยแล้ว
                  </p>

                  <div className="pt-4 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="px-5 py-2.5 rounded-md border border-[#b99a65] text-[#86693b] text-xs font-medium cursor-pointer hover:bg-[#b99a65]/10"
                    >
                      ทำแบบทดสอบอีกครั้ง
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
