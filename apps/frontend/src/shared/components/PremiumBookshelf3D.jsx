import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Icon from "./ui/Icon.jsx";
import { arrowRightIcon, bookOpenIcon, handPointerIcon } from "./ui/iconPaths.js";

const SHELF_HEIGHT = 0.15;
const BOOK_ASPECT = 1.5;
const BOOK_THICKNESS = 0.08;
const BOOK_FILL = 0.65;
const CAMERA_HEIGHT = 2.8;

let audioCtx = null;
let audioReady = false;

function ensureAudioContext() {
  if (audioCtx) return audioCtx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  } catch {}
  return audioCtx;
}

function activateAudio() {
  if (!audioCtx || audioReady) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  audioReady = true;
}

function playHoverSound() {
  if (!audioReady) return;
  try {
    const ctx = audioCtx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.06);
    gain.gain.setValueAtTime(0.025, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch {}
}

function playSelectSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  activateAudio();
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {}
}

function drawThematicIcon(ctx, x, y, size, unitId, color, isLight) {
  ctx.save();
  ctx.strokeStyle = isLight ? "rgba(158,113,36,0.75)" : "rgba(212,168,83,0.85)";
  ctx.fillStyle = isLight ? "rgba(158,113,36,0.15)" : "rgba(212,168,83,0.2)";
  ctx.lineWidth = 3.5;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const cleanId = String(unitId).replace("group-", "");

  if (cleanId === "1") {
    ctx.beginPath();
    ctx.arc(x - size*0.18, y - size*0.08, size*0.28, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - size*0.35, y + size*0.12);
    ctx.lineTo(x - size*0.44, y + size*0.22);
    ctx.lineTo(x - size*0.24, y + size*0.18);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + size*0.2, y - size*0.2, size*0.22, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + size*0.28, y - size*0.04);
    ctx.lineTo(x + size*0.36, y + size*0.04);
    ctx.lineTo(x + size*0.18, y - size*0.01);
    ctx.stroke();
  } 
  else if (cleanId === "2") {
    ctx.beginPath();
    ctx.moveTo(x, y - size*0.45);
    ctx.lineTo(x + size*0.4, y - size*0.08);
    ctx.lineTo(x - size*0.4, y - size*0.08);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.rect(x - size*0.3, y - size*0.08, size*0.6, size*0.42);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.rect(x - size*0.1, y + size*0.12, size*0.2, size*0.22);
    ctx.stroke();
  } 
  else if (cleanId === "3") {
    ctx.beginPath();
    ctx.rect(x - size*0.28, y - size*0.12, size*0.56, size*0.46);
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(x, y - size*0.12, size*0.18, Math.PI, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y + size*0.02);
    ctx.lineTo(x + size*0.08, y + size*0.18);
    ctx.lineTo(x - size*0.08, y + size*0.18);
    ctx.closePath();
    ctx.stroke();
  } 
  else if (cleanId === "4") {
    ctx.beginPath();
    ctx.arc(x, y, size*0.35, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();

    for (let angle = 0; angle < 360; angle += 90) {
      const rad = (angle * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(rad) * size*0.26, y + Math.sin(rad) * size*0.26);
      ctx.lineTo(x + Math.cos(rad) * size*0.33, y + Math.sin(rad) * size*0.33);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + size*0.18, y - size*0.08);
    ctx.moveTo(x, y);
    ctx.lineTo(x - size*0.04, y - size*0.14);
    ctx.stroke();
  } 
  else if (cleanId === "5") {
    ctx.beginPath();
    ctx.arc(x, y, size*0.38, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y - size*0.28);
    ctx.lineTo(x + size*0.1, y);
    ctx.lineTo(x, y + size*0.28);
    ctx.lineTo(x - size*0.1, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isLight ? "#b52b1a" : "#d44036";
    ctx.beginPath();
    ctx.moveTo(x, y - size*0.28);
    ctx.lineTo(x + size*0.1, y);
    ctx.lineTo(x - size*0.1, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function createCoverTexture(zhTitle = "华韵", title = "huá yùn", no = "一", color = "#c24e36", isLight = false, unitId = "1") {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const w = canvas.width, h = canvas.height;

    const grad = ctx.createRadialGradient(w/2, h/2, 60, w/2, h/2, 400);
    if (isLight) {
      grad.addColorStop(0, lighten(color, 0.25));
      grad.addColorStop(0.6, color);
      grad.addColorStop(1, darken(color, 0.15));
    } else {
      grad.addColorStop(0, color);
      grad.addColorStop(0.6, darken(color, 0.2));
      grad.addColorStop(1, darken(color, 0.4));
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = isLight ? "rgba(0,0,0,0.02)" : "rgba(255,255,255,0.03)";
    for (let i = 0; i < 300; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    const inset = 24;
    const frameColor = isLight ? "#9e7124" : "#d4a853";
    const frameSub = isLight ? "#b88b3a" : "#f3d18c";

    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(inset, inset, w - inset*2, h - inset*2);
    ctx.lineWidth = 2;
    ctx.strokeRect(inset + 10, inset + 10, w - (inset+10)*2, h - (inset+10)*2);

    const corners = [[inset+16,inset+16],[w-inset-16,inset+16],[inset+16,h-inset-16],[w-inset-16,h-inset-16]];
    ctx.fillStyle = frameColor;
    corners.forEach(([cx,cy]) => { ctx.beginPath(); ctx.arc(cx,cy,6,0,Math.PI*2); ctx.fill(); });

    const sealX = w/2 - 30, sealY = 56;
    ctx.fillStyle = isLight ? "#a62617" : "#b52b1a";
    ctx.fillRect(sealX, sealY, 60, 60);
    ctx.strokeStyle = frameSub;
    ctx.lineWidth = 3;
    ctx.strokeRect(sealX+5, sealY+5, 50, 50);
    ctx.fillStyle = "#fff";
    ctx.font = "900 30px 'Noto Serif SC', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(no || "华", w/2, sealY + 30);

    ctx.strokeStyle = isLight ? "rgba(158,113,36,0.3)" : "rgba(212,168,83,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w/2, h/2 - 60, 136, 0, Math.PI*2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w/2, h/2 - 60, 128, 0, Math.PI*2);
    ctx.stroke();

    drawThematicIcon(ctx, w/2, h/2 - 120, 130, unitId, color, isLight);

    if (isLight) {
      const inkGrad = ctx.createLinearGradient(0, h/2 - 30, 0, h/2 + 50);
      inkGrad.addColorStop(0, "#fff");
      inkGrad.addColorStop(0.4, "#fff2cf");
      inkGrad.addColorStop(1, "#fcd885");
      ctx.fillStyle = inkGrad;
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 10;
    } else {
      const goldGrad = ctx.createLinearGradient(0, h/2 - 30, 0, h/2 + 50);
      goldGrad.addColorStop(0, "#fff5d0");
      goldGrad.addColorStop(0.5, "#ffd54f");
      goldGrad.addColorStop(1, "#ffb300");
      ctx.fillStyle = goldGrad;
      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 14;
    }
    ctx.font = "900 52px 'Noto Serif SC', serif";
    ctx.fillText(zhTitle, w/2, h/2 + 15);
    ctx.shadowBlur = 0;

    ctx.fillStyle = isLight ? "#fce7b6" : "#f3d18c";
    ctx.font = "800 16px 'Noto Serif SC', sans-serif";
    ctx.fillText((title || "HUAYUN HUB").toUpperCase(), w/2, h/2 + 75);

    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w/2 - 70, h/2 + 95);
    ctx.lineTo(w/2 + 70, h/2 + 95);
    ctx.stroke();

    ctx.fillStyle = isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.75)";
    ctx.font = "600 15px 'Noto Serif SC', serif";
    ctx.fillText("华韵学堂 · HUAYUN CHINESE", w/2, h - 58);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  } catch { return null; }
}

function createSpineTexture(zhTitle = "华韵", color = "#c24e36", isLight = false) {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const w = canvas.width, h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    if (isLight) {
      grad.addColorStop(0, darken(color, 0.1));
      grad.addColorStop(0.5, darken(color, 0.2));
      grad.addColorStop(1, darken(color, 0.35));
    } else {
      grad.addColorStop(0, darken(color, 0.25));
      grad.addColorStop(0.5, darken(color, 0.4));
      grad.addColorStop(1, darken(color, 0.55));
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const frameColor = isLight ? "#9e7124" : "#d4a853";
    ctx.fillStyle = frameColor;
    ctx.fillRect(14, 20, w - 28, 6);
    ctx.fillRect(14, h - 26, w - 28, 6);

    ctx.fillStyle = isLight ? "#fce7b6" : "#f3d18c";
    for (let i = 0; i < 5; i++) {
      const y = 40 + i * (h - 80) / 4;
      ctx.beginPath(); ctx.arc(12, y, 4, 0, Math.PI*2); ctx.fill();
    }

    ctx.fillStyle = isLight ? "#fff" : "#ffd54f";
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 8;
    ctx.font = "900 26px 'Noto Serif SC', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const chars = (zhTitle || "华韵").split("huá yùn");
    const startY = h/2 - ((chars.length-1)*38)/2;
    chars.forEach((ch,i) => ctx.fillText(ch, w/2 + 5, startY + i*38));

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  } catch { return null; }
}

function lighten(hex, amt) {
  const c = hex.replace("#","");
  const n = parseInt(c.length===3 ? c.split("").map(x=>x+x).join("") : c, 16);
  const r = Math.min(255, ((n>>16)&0xff) + Math.round(255*amt));
  const g = Math.min(255, ((n>>8)&0xff) + Math.round(255*amt));
  const b = Math.min(255, (n&0xff) + Math.round(255*amt));
  return `rgb(${r},${g},${b})`;
}
function darken(hex, amt) {
  const c = hex.replace("#","");
  const n = parseInt(c.length===3 ? c.split("").map(x=>x+x).join("") : c, 16);
  const r = Math.max(0, ((n>>16)&0xff) - Math.round(255*amt));
  const g = Math.max(0, ((n>>8)&0xff) - Math.round(255*amt));
  const b = Math.max(0, (n&0xff) - Math.round(255*amt));
  return `rgb(${r},${g},${b})`;
}

function createBookMesh(bookData, width = 0.7, height = 1.05, depth = 0.14, isLight = false) {
  const group = new THREE.Group();
  group.userData = { bookId: bookData.id, bookWidth: width, homeX: 0, homeY: 0 };

  const baseColor = new THREE.Color(bookData.color ?? "#c24e36");
  const coverColor = isLight
    ? baseColor.clone().lerp(new THREE.Color(0xf5efeb), 0.35)
    : baseColor.clone().lerp(new THREE.Color(0x15181f), 0.25);
  const coverColorHex = "#" + coverColor.getHexString();

  const pagesColor = new THREE.Color(isLight ? 0xfcf9f2 : 0xf6f0e6);
  const goldColor = new THREE.Color(isLight ? 0x9e7124 : 0xd4a853);

  const pagesGeo = new THREE.BoxGeometry(width * 0.86, height * 0.94, depth * 0.78);
  const pagesMat = new THREE.MeshStandardMaterial({ color: pagesColor, roughness: 0.85 });
  const pagesMesh = new THREE.Mesh(pagesGeo, pagesMat);
  pagesMesh.position.x = 0.02 * width;
  group.add(pagesMesh);

  const frontGroup = new THREE.Group();
  frontGroup.position.set(-width/2, 0, depth/2);

  const loader = new THREE.TextureLoader();
  const coverTex = loader.load(`/covers/cover${bookData.id}.webp`);
  coverTex.colorSpace = THREE.SRGBColorSpace;
  group.userData._coverTex = coverTex;

  const coverMat = new THREE.MeshStandardMaterial({ color: coverColor, roughness: 0.3, metalness: 0.15 });
  const faceMat = coverTex
    ? new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.2, metalness: 0.1 })
    : coverMat;

  const frontMats = [coverMat, coverMat, coverMat, coverMat, faceMat, coverMat];
  const frontGeo = new THREE.BoxGeometry(width, height, 0.028);
  frontGeo.translate(width/2, 0, 0.014);
  const frontMesh = new THREE.Mesh(frontGeo, frontMats);
  frontGroup.add(frontMesh);
  group.add(frontGroup);
  group.userData._frontGroup = frontGroup;

  const backGeo = new THREE.BoxGeometry(width, height, 0.028);
  const backMat = new THREE.MeshStandardMaterial({ color: coverColor.clone().multiplyScalar(0.75), roughness: 0.4 });
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.z = -(depth/2 + 0.014);
  group.add(backMesh);

  const spineTex = createSpineTexture(bookData.zhTitle, coverColorHex, isLight);
  group.userData._spineTex = spineTex;

  const spineGeo = new THREE.CylinderGeometry(
    (depth+0.028)/2, (depth+0.028)/2, height, 16, 1, false, Math.PI/2, Math.PI
  );
  const spineMat = new THREE.MeshStandardMaterial({
    map: spineTex ?? undefined,
    color: spineTex ? 0xffffff : coverColor.clone().multiplyScalar(0.65),
    roughness: 0.35, metalness: 0.15
  });
  const spineMesh = new THREE.Mesh(spineGeo, spineMat);
  spineMesh.position.set(-width/2, 0, 0);
  spineMesh.rotation.z = Math.PI;
  group.add(spineMesh);

  for (const yFrac of [-0.4, 0.4]) {
    const bandGeo = new THREE.CylinderGeometry((depth+0.028)/2, (depth+0.028)/2, 0.03, 16, 1, false, Math.PI/2, Math.PI);
    const bandMat = new THREE.MeshStandardMaterial({ color: goldColor, metalness: 0.9, roughness: 0.1 });
    const band = new THREE.Mesh(bandGeo, bandMat);
    band.position.set(-width/2, height*yFrac, 0);
    band.rotation.z = Math.PI;
    group.add(band);
  }

  // Removed red ribbon bookmarks from the books

  return group;
}

function createDustParticles(count = 60) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i*3] = (Math.random()-0.5) * 7;
    pos[i*3+1] = (Math.random()-0.5) * 3;
    pos[i*3+2] = (Math.random()-0.5) * 2;
    speeds[i] = 0.15 + Math.random() * 0.35;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xd4a853, size: 0.04, transparent: true, opacity: 0.55,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const pts = new THREE.Points(geo, mat);
  pts.userData = { speeds };
  return pts;
}

export default function PremiumBookshelf3D({
  books = [],
  activeId = null,
  onSelectBook,
  language = "th",
  theme = "light"
}) {
  const hostRef = useRef(null);
  const activeIdRef = useRef(activeId);
  const onSelectRef = useRef(onSelectBook);
  const booksRef = useRef(books);
  const [hoveredId, setHoveredId] = useState(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => { activeIdRef.current = activeId; }, [activeId]);
  useEffect(() => { onSelectRef.current = onSelectBook; }, [onSelectBook]);
  useEffect(() => { booksRef.current = books; }, [books]);

  const booksKey = useMemo(() => books.map(b => `${b.id}-${b.color}`).join("|"), [books]);

  useEffect(() => {
    const host = hostRef.current;
    const currentBooks = booksRef.current;
    if (!host || !currentBooks.length || webglError) return;

    let renderer = null, ro = null, disposed = false;

    try {
      const isLight = theme === "light";

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.setSize(host.clientWidth, host.clientHeight, true);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.className = "three-shelf-canvas";

      while (host.firstChild) host.removeChild(host.firstChild);
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
      camera.position.set(0, 0.12, 9.5);
      camera.lookAt(0, 0, 0);

      scene.add(new THREE.AmbientLight(0xffffff, isLight ? 0.9 : 0.65));

      const keyLight = new THREE.DirectionalLight(isLight ? 0xfffaee : 0xfff5e8, isLight ? 2.4 : 1.9);
      keyLight.position.set(4, 9, 8);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xc24e36, 1.2, 20, 2);
      rimLight.position.set(-5, 2, 5);
      scene.add(rimLight);

      const goldLight = new THREE.PointLight(0xe6b85f, 1.0, 20, 2);
      goldLight.position.set(5, -2, 4);
      scene.add(goldLight);

      const dust = createDustParticles(70);
      scene.add(dust);

      const plankMat = new THREE.MeshStandardMaterial({
        color: isLight ? 0x8b5a2b : 0x2a1a10, roughness: 0.45, metalness: 0.15
      });
      const plankGeo = new THREE.BoxGeometry(1, SHELF_HEIGHT, 1.1);
      const shelfPlank = new THREE.Mesh(plankGeo, plankMat);

      const trimMat = new THREE.MeshStandardMaterial({ color: 0xd4a853, metalness: 0.85, roughness: 0.2 });
      const trimGeo = new THREE.BoxGeometry(1, 0.02, 0.018);
      const plankTrim = new THREE.Mesh(trimGeo, trimMat);
      shelfPlank.add(plankTrim);
      plankTrim.position.set(0, SHELF_HEIGHT/2 + 0.01, 0.56);

      const bookGroups = currentBooks.map(b => {
        const bg = createBookMesh(b, 0.7, 1.05, 0.22, isLight);
        bg.traverse(ch => { if (ch.isMesh) { ch.castShadow = true; ch.receiveShadow = true; } });
        scene.add(bg);
        return bg;
      });

      let viewW = 0;
      const resize = () => {
        if (!host || disposed) return;
        const pxW = Math.max(1, host.clientWidth);
        const pxH = Math.max(1, host.clientHeight);
        viewW = CAMERA_HEIGHT * (pxW / pxH);
        const n = Math.max(1, bookGroups.length);
        const slotW = viewW / n;
        const inset = slotW * 0.12;

        camera.left = -viewW/2 - inset;
        camera.right = viewW/2 + inset;
        camera.top = CAMERA_HEIGHT/2;
        camera.bottom = -CAMERA_HEIGHT/2;
        camera.updateProjectionMatrix();

        const bookW = slotW * BOOK_FILL;
        const bookH = bookW * BOOK_ASPECT;
        const bookBottomY = -(bookH/2);

        shelfPlank.scale.set(viewW + inset*2, 1, 1);
        shelfPlank.position.set(0, bookBottomY - SHELF_HEIGHT/2 - 0.02, -bookW * BOOK_THICKNESS * 0.35);

        const slants = [-0.08, 0.06, -0.01, -0.05, 0.09];
        bookGroups.forEach((bg, i) => {
          const slant = slants[i] ?? 0;
          const x = -viewW/2 + slotW * (i + 0.5) + (slant * 0.15);
          bg.userData.homeX = x;
          bg.userData.homeY = 0;
          bg.userData.homeRotZ = slant;
          bg.userData.bookWidth = bookW;
          bg.position.set(x, 0, 0);
          bg.rotation.z = slant;
          const scale = bookW / 0.7;
          bg.scale.setScalar(scale);
        });

        renderer.setSize(pxW, pxH, true);
      };

      ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2(-999, -999);
      let hovered = null, prevHovered = null;

      const onPointerMove = e => {
        if (!renderer?.domElement) return;
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };
      const onPointerLeave = () => {
        mouse.set(-999, -999);
        hovered = null; prevHovered = null;
        setHoveredId(null);
        document.body.style.cursor = "default";
      };
      const onClick = e => {
        if (!renderer?.domElement) return;
        const rect = renderer.domElement.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
        const hits = raycaster.intersectObjects(bookGroups, true);
        if (hits.length) {
          let obj = hits[0].object;
          while (obj && !obj.userData.bookId && obj.parent) obj = obj.parent;
          if (obj?.userData?.bookId) {
            playSelectSound();
            onSelectRef.current?.(obj.userData.bookId);
          }
        }
      };

      renderer.domElement.addEventListener("pointermove", onPointerMove);
      renderer.domElement.addEventListener("pointerleave", onPointerLeave);
      renderer.domElement.addEventListener("click", onClick);

      let prevFrame = performance.now();
      renderer.setAnimationLoop(frameTime => {
        if (disposed || document.hidden) return;
        const dt = Math.min((frameTime - prevFrame) / 1000, 0.05);
        prevFrame = frameTime;
        const ease = 1 - Math.pow(0.001, dt);

        const posAttr = dust.geometry.attributes.position;
        const posArr = posAttr.array;
        const spd = dust.userData.speeds;
        for (let i = 0; i < spd.length; i++) {
          posArr[i*3+1] += spd[i] * dt * 0.2;
          if (posArr[i*3+1] > 1.8) posArr[i*3+1] = -1.5;
        }
        posAttr.needsUpdate = true;

        if (mouse.x !== -999) {
          raycaster.setFromCamera(mouse, camera);
          const hits = raycaster.intersectObjects(bookGroups, true);
          if (hits.length) {
            let obj = hits[0].object;
            while (obj && !obj.userData.bookId && obj.parent) obj = obj.parent;
            hovered = obj?.userData?.bookId ?? null;
            if (hovered !== prevHovered) {
              if (hovered) {
                playHoverSound();
                const found = booksRef.current.find(b => String(b.id) === String(hovered));
                requestAnimationFrame(() => setHoveredId(found ?? null));
              } else {
                requestAnimationFrame(() => setHoveredId(null));
              }
              prevHovered = hovered;
            }
            document.body.style.cursor = hovered ? "pointer" : "default";
          } else {
            if (hovered !== null) {
              hovered = null; prevHovered = null;
              requestAnimationFrame(() => setHoveredId(null));
              document.body.style.cursor = "default";
            }
          }
        }

        const n = Math.max(1, bookGroups.length);
        const slotWorld = viewW / n;
        const SEL_SPREAD = slotWorld * 0.45;
        const HOV_SPREAD = slotWorld * 0.12;

        const activeIdx = bookGroups.findIndex(
          bg => String(activeIdRef.current) === String(bg.userData.bookId)
        );

        bookGroups.forEach((bg, i) => {
          const isSel = String(activeIdRef.current) === String(bg.userData.bookId);
          const isHov = !isSel && String(hovered) === String(bg.userData.bookId);
          const bw = bg.userData.bookWidth;

          let spread = 0;
          if (activeIdx >= 0 && !isSel) spread = i < activeIdx ? -SEL_SPREAD : SEL_SPREAD;
          else if (hovered !== null && !isHov && activeIdx < 0) {
            const hi = bookGroups.findIndex(g => String(hovered) === String(g.userData.bookId));
            if (hi >= 0) spread = i < hi ? -HOV_SPREAD : HOV_SPREAD;
          }

                   const targetX = bg.userData.homeX + spread;
          
          // Gentle floating/wobbling effect when sitting idle to make the scene alive
          let floatY = 0;
          let floatRotZ = 0;
          if (!isSel && !isHov) {
            floatY = Math.sin(frameTime * 0.0018 + i * 1.5) * 0.018;
            floatRotZ = Math.cos(frameTime * 0.0015 + i * 1.2) * 0.008;
          }

          const targetY = bg.userData.homeY + (isSel ? bw * 0.3 : isHov ? bw * 0.14 : 0) + floatY;
          const targetZ = isSel ? bw * 0.9 : isHov ? bw * 0.35 : 0;
          const targetRotY = isSel ? -0.12 : isHov ? -0.06 : 0;
          const targetCoverRot = isSel ? -0.38 : isHov ? -0.22 : 0;

          bg.position.x += (targetX - bg.position.x) * ease;
          bg.position.y += (targetY - bg.position.y) * ease;
          bg.position.z += (targetZ - bg.position.z) * ease;
          bg.rotation.y += (targetRotY - bg.rotation.y) * ease;

          const targetRotZ = (isSel || isHov) ? 0 : ((bg.userData.homeRotZ ?? 0) + floatRotZ);
          bg.rotation.z += (targetRotZ - bg.rotation.z) * ease;

          const coverGrp = bg.userData._frontGroup;
          if (coverGrp) coverGrp.rotation.y += (targetCoverRot - coverGrp.rotation.y) * ease;
        });

        renderer.render(scene, camera);
      });

      return () => {
        disposed = true;
        renderer?.setAnimationLoop(null);
        ro?.disconnect();
        if (renderer?.domElement) {
          renderer.domElement.removeEventListener("pointermove", onPointerMove);
          renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
          renderer.domElement.removeEventListener("click", onClick);
          if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
        }
        document.body.style.cursor = "default";

        bookGroups.forEach(bg => {
          bg.userData._coverTex?.dispose();
          bg.userData._spineTex?.dispose();
          bg.traverse(ch => {
            if (ch.isMesh) {
              ch.geometry.dispose();
              (Array.isArray(ch.material) ? ch.material : [ch.material]).forEach(m => {
                m.map?.dispose(); m.dispose();
              });
            }
          });
        });

        dust.geometry.dispose(); dust.material.dispose();
        plankGeo.dispose(); plankMat.dispose(); trimGeo.dispose(); trimMat.dispose();
        renderer?.dispose();
      };
    } catch (err) {
      console.warn("WebGL bookshelf failed, using fallback", err);
      setWebglError(true);
    }
  }, [booksKey, theme, webglError]);

  if (webglError) {
    return (
      <div className="premium-bookshelf-fallback" role="list" aria-label={language==="th"?"ชั้นหนังสือ":"书架"}>
        {books.map(b => (
          <article key={b.id} className={`fallback-book-card ${String(activeId)===String(b.id)?"active":""}`}
            style={{ "--book-color": b.color }}
            onClick={() => { playSelectSound(); onSelectBook?.(b.id); }}
            role="listitem" tabIndex={0}
            onKeyDown={e => { if (e.key==="Enter"||e.key===" ") { e.preventDefault(); onSelectBook?.(b.id); } }}
          >
            <div className="fallback-cover" style={{ background: b.color }}>
              <span className="fallback-no">{b.no}</span>
              <span className="fallback-zh">{b.zhTitle}</span>
            </div>
            <div className="fallback-info">
              <strong>{b.title}</strong>
              <small>{b.subtitle}</small>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="three-shelf">
      <div ref={hostRef} className="three-shelf-viewport" />

      {hoveredId && (
        <div className="premium-preview-card" style={{ "--card-accent": hoveredId.color }}
          onClick={() => { playSelectSound(); onSelectBook?.(hoveredId.id); }}
        >
          <div className="preview-header">
            <span className="preview-tag" style={{ background: hoveredId.color }}>
              {hoveredId.type==="unit"?(language==="th"?`หน่วย ${hoveredId.id}`:`第 ${hoveredId.id} 单元`)
                :hoveredId.type==="tips"?(language==="th"?"คู่มือ":"指南")
                :(language==="th"?"ทดสอบ":"测验")}
            </span>
            <small>{hoveredId.subtitle}</small>
          </div>
          <h4>{hoveredId.title}</h4>
          <p>{hoveredId.desc}</p>
          <button className="preview-cta">
            <Icon paths={bookOpenIcon} />
            <span>{language==="th"?"เปิดอ่านเล่มนี้":"打开阅读"}</span>
            <Icon paths={arrowRightIcon} />
          </button>
        </div>
      )}

      <div className="three-shelf-help">
        <Icon paths={handPointerIcon} />
        <span>{language==="th"?"คลิกหยิบหนังสือเพื่อเปิดอ่าน":"点击书籍即可打开"}</span>
      </div>
    </div>
  );
}
