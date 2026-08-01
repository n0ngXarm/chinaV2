/**
 * SingleBookCanvas — state-of-the-art 3D book renderer.
 *
 * Features:
 *  - Dynamic 2D-to-3D Cover Canvas Texture (title, gold foil frame, seal emblem, serif typography).
 *  - Ornate Curved Spine with gold foil bands & vertical Chinese title.
 *  - Multi-layer paper block + inner page sheet that fans open on hover.
 *  - Animated hanging bookmark ribbon with realistic sway dynamics.
 *  - Soft breathing drop shadow.
 *  - Interactive mouse parallax & cover opening animation.
 *  - IntersectionObserver pause & clean disposal.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";

// ── Constants ─────────────────────────────────────────────────────────────────
const BOOK_W = 1.10;   // world units
const BOOK_H = 1.62;
const BOOK_D = 0.22;
const IDLE_SPEED = 0.38;

// ── Dynamic Canvas Texture Generator ──────────────────────────────────────────
function createCoverTexture(zhTitle = "华韵", title = "huá yùn", no = "一", baseHex = "#c24e36") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 752;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const w = canvas.width;
  const h = canvas.height;

  // 1. Background gradient with rich leather/paper depth
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(0.5, darkenColor(baseHex, 0.15));
  grad.addColorStop(1, darkenColor(baseHex, 0.35));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle silk/paper grain texture
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  for (let i = 0; i < 400; i++) {
    const rx = Math.random() * w;
    const ry = Math.random() * h;
    const rw = Math.random() * 3 + 1;
    ctx.fillRect(rx, ry, rw, rw);
  }

  // 2. Gold foil border frame
  ctx.strokeStyle = "#d4a853";
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, w - 64, h - 64);

  // Corner filigree accents
  const corners = [
    [40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40]
  ];
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.strokeStyle = "#e8c373";
    ctx.stroke();
  });

  // 3. Top seal emblem (red square with Chinese character)
  const sealX = w / 2 - 28;
  const sealY = 64;
  ctx.fillStyle = "#a82e1d";
  ctx.fillRect(sealX, sealY, 56, 56);
  ctx.strokeStyle = "#e8c373";
  ctx.lineWidth = 2;
  ctx.strokeRect(sealX + 3, sealY + 3, 50, 50);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 28px 'Noto Serif SC', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(no || "华", w / 2, sealY + 28);

  // 4. Large Chinese Title (Vertical or Centered)
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
  ctx.shadowBlur = 8;
  ctx.font = "900 48px 'Noto Serif SC', serif";
  ctx.fillText(zhTitle, w / 2, h / 2 - 10);

  // 5. English Subtitle
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#d4a853";
  ctx.font = "700 18px 'Noto Serif SC', sans-serif";
  ctx.letterSpacing = "2px";
  ctx.fillText((title || "HUAYUN CLASS").toUpperCase(), w / 2, h / 2 + 55);

  // 6. Bottom publishing mark
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  ctx.font = "600 14px 'Noto Serif SC', serif";
  ctx.fillText("华韵学堂 · LEARNING HUB", w / 2, h - 60);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function darkenColor(hex, amount) {
  const c = hex.replace("#", "");
  const n = parseInt(c.length === 3 ? c.split("").map((x) => x + x).join("") : c, 16);
  const r = Math.max(0, ((n >> 16) & 0xff) - Math.round(255 * amount));
  const g = Math.max(0, ((n >> 8)  & 0xff) - Math.round(255 * amount));
  const b = Math.max(0, ( n        & 0xff) - Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}

// ── 3D Book Mesh Builder ──────────────────────────────────────────────────────
function buildBook(hexColor, zhTitle, title, no) {
  const group = new THREE.Group();

  const coverColor = new THREE.Color(hexColor ?? "#c24e36");
  const spineColor = coverColor.clone().multiplyScalar(0.70);
  const pagesColor = new THREE.Color(0xf6f0e6);
  const goldColor  = new THREE.Color(0xd4a853);

  // 1. Pages block
  const pagesGeo = new THREE.BoxGeometry(BOOK_W * 0.92, BOOK_H * 0.97, BOOK_D * 0.82);
  const pagesMat = new THREE.MeshStandardMaterial({
    color: pagesColor,
    roughness: 0.85,
    metalness: 0,
  });
  const pagesMesh = new THREE.Mesh(pagesGeo, pagesMat);
  pagesMesh.position.x = 0.02;
  group.add(pagesMesh);

  // 2. Front Cover Group (Pivots from the spine / left edge)
  const frontCoverGroup = new THREE.Group();
  frontCoverGroup.position.set(-BOOK_W / 2, 0, BOOK_D / 2);

  // Front cover board with multi-materials
  const frontCoverTexture = createCoverTexture(zhTitle, title, no, hexColor);
  const coverMat = new THREE.MeshStandardMaterial({
    color: coverColor, roughness: 0.28, metalness: 0.18
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: frontCoverTexture, roughness: 0.22, metalness: 0.15
  });

  // Material array: [+x, -x, +y, -y, +z (front face), -z]
  const frontMaterials = [
    coverMat, coverMat, coverMat, coverMat, faceMat, coverMat
  ];

  const frontGeo = new THREE.BoxGeometry(BOOK_W, BOOK_H, 0.028);
  frontGeo.translate(BOOK_W / 2, 0, 0.014); // Pivot on left edge

  const frontMesh = new THREE.Mesh(frontGeo, frontMaterials);
  frontCoverGroup.add(frontMesh);

  // Inner opening page sheet (fans out slightly on hover)
  const innerPageGroup = new THREE.Group();
  innerPageGroup.position.set(-BOOK_W / 2, 0, BOOK_D / 2 - 0.02);

  const innerPageGeo = new THREE.BoxGeometry(BOOK_W * 0.94, BOOK_H * 0.96, 0.003);
  innerPageGeo.translate(BOOK_W * 0.94 / 2, 0, 0);
  const innerPageMat = new THREE.MeshStandardMaterial({
    color: 0xfffdfa, roughness: 0.6, metalness: 0
  });
  const innerPageMesh = new THREE.Mesh(innerPageGeo, innerPageMat);
  innerPageGroup.add(innerPageMesh);
  group.add(innerPageGroup);

  group.add(frontCoverGroup);

  // 3. Back cover
  const backGeo = new THREE.BoxGeometry(BOOK_W, BOOK_H, 0.028);
  const backMat = new THREE.MeshStandardMaterial({
    color: coverColor.clone().multiplyScalar(0.82), roughness: 0.45, metalness: 0.1
  });
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.z = -(BOOK_D / 2 + 0.014);
  group.add(backMesh);

  // 4. Curved Spine
  const spineGeo = new THREE.CylinderGeometry(
    (BOOK_D + 0.028) / 2, (BOOK_D + 0.028) / 2, BOOK_H, 16, 1, false, Math.PI / 2, Math.PI
  );
  const spineMat = new THREE.MeshStandardMaterial({
    color: spineColor, roughness: 0.35, metalness: 0.15
  });
  const spineMesh = new THREE.Mesh(spineGeo, spineMat);
  spineMesh.position.set(-BOOK_W / 2, 0, 0);
  spineMesh.rotation.z = Math.PI;
  group.add(spineMesh);

  // Gold accent bands on spine
  for (const yOffset of [-0.55, 0.55]) {
    const bandGeo = new THREE.CylinderGeometry(
      (BOOK_D + 0.035) / 2, (BOOK_D + 0.035) / 2, 0.04, 16, 1, false, Math.PI / 2, Math.PI
    );
    const bandMat = new THREE.MeshStandardMaterial({ color: goldColor, metalness: 0.85, roughness: 0.15 });
    const band = new THREE.Mesh(bandGeo, bandMat);
    band.position.set(-BOOK_W / 2, yOffset, 0);
    band.rotation.z = Math.PI;
    group.add(band);
  }

  // 5. Hanging bookmark ribbon
  const ribbonGeo = new THREE.BoxGeometry(0.09, 0.65, 0.005);
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xd44036), roughness: 0.35, metalness: 0.15
  });
  const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbon.position.set(0.1, -BOOK_H / 2 - 0.22, 0.02);
  ribbon.rotation.z = -0.15;
  group.add(ribbon);

  // 6. Soft Drop Shadow Floor Disc
  const shadowGeo = new THREE.PlaneGeometry(BOOK_W * 1.5, BOOK_W * 1.5);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext("2d");
  if (sCtx) {
    const radGrad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    radGrad.addColorStop(0, "rgba(0, 0, 0, 0.45)");
    radGrad.addColorStop(0.5, "rgba(0, 0, 0, 0.18)");
    radGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    sCtx.fillStyle = radGrad;
    sCtx.fillRect(0, 0, 128, 128);
  }
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex, transparent: true, opacity: 0.75, depthWrite: false
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.set(0, -BOOK_H / 2 - 0.35, 0);
  group.add(shadowMesh);

  return { group, frontCoverGroup, innerPageGroup, ribbon, shadowMesh, frontCoverTexture };
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function SingleBookCanvas({
  color = "#c24e36",
  theme = "light",
  zhTitle = "华韵",
  title = "",
  no = "一"
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const isLight = theme === "light";
    const parentRow = host.closest(".bss-row") || host.parentElement;

    let mouseX = 0, mouseY = 0;
    let isHovered = false;

    const onPointerMove = (e) => {
      if (!parentRow) return;
      const rect = parentRow.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = Math.max(-0.5, Math.min(0.5, x));
      mouseY = Math.max(-0.5, Math.min(0.5, y));
    };

    const onPointerEnter = () => { isHovered = true; };
    const onPointerLeave = () => { isHovered = false; mouseX = 0; mouseY = 0; };

    if (parentRow) {
      parentRow.addEventListener("pointermove", onPointerMove);
      parentRow.addEventListener("pointerenter", onPointerEnter);
      parentRow.addEventListener("pointerleave", onPointerLeave);
    }

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;
    renderer.domElement.className = "bss-book-webgl";
    host.appendChild(renderer.domElement);

    // ── Scene + camera ────────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    // Positioned slightly closer so book fills the color panel prominently
    camera.position.set(0.22, 0.1, 3.8);
    camera.lookAt(0, 0, 0);

    // ── Lights ────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, isLight ? 0.85 : 0.65));

    const key = new THREE.DirectionalLight(isLight ? 0xfffaee : 0xfff5e8, isLight ? 2.3 : 1.9);
    key.position.set(4, 6, 6);
    scene.add(key);

    const rim = new THREE.PointLight(isLight ? 0xffe6c8 : 0xffd6b0, isLight ? 1.4 : 1.7, 18, 2);
    rim.position.set(-4, 2, 4);
    scene.add(rim);

    const bounce = new THREE.PointLight(isLight ? 0xd0e8ff : 0xc0e0ff, isLight ? 0.7 : 0.8, 14, 2);
    bounce.position.set(3, -3, 3);
    scene.add(bounce);

    // ── 3D Book Assembly ──────────────────────────────────────────────────
    const {
      group: book,
      frontCoverGroup,
      innerPageGroup,
      ribbon,
      shadowMesh,
      frontCoverTexture
    } = buildBook(color, zhTitle, title, no);

    book.rotation.y =  0.38;
    book.rotation.x = -0.06;
    scene.add(book);

    // ── Resize ────────────────────────────────────────────────────────────
    const resize = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, true);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // ── Animation Loop ────────────────────────────────────────────────────
    let disposed = false;
    let active   = false;
    let currRotY = 0.38;
    let currRotX = -0.06;
    let currCoverRotY = 0;
    let currInnerRotY = 0;

    const start = () => {
      if (active || disposed) return;
      active = true;
      renderer.setAnimationLoop((t) => {
        if (disposed) return;
        const s = t * 0.001 * IDLE_SPEED;

        // Idle float & tilt
        const idleRotY = 0.38 + Math.sin(s) * 0.10;
        const idleRotX = -0.06 + Math.sin(s * 0.7) * 0.035;
        const idlePosY = Math.sin(s * 1.1) * 0.06;

        // Target rotation with mouse parallax
        const targetRotY = idleRotY + mouseX * 0.50;
        const targetRotX = idleRotX - mouseY * 0.35;
        const targetCoverRotY = isHovered ? -0.36 : 0; // Front cover opens on hover
        const targetInnerRotY = isHovered ? -0.16 : 0; // First page fans out

        // Smooth damping (lerp)
        currRotY += (targetRotY - currRotY) * 0.08;
        currRotX += (targetRotX - currRotX) * 0.08;
        currCoverRotY += (targetCoverRotY - currCoverRotY) * 0.08;
        currInnerRotY += (targetInnerRotY - currInnerRotY) * 0.08;

        book.rotation.y = currRotY;
        book.rotation.x = currRotX;
        book.position.y = idlePosY;

        frontCoverGroup.rotation.y = currCoverRotY;
        innerPageGroup.rotation.y  = currInnerRotY;

        // Bookmark ribbon sway
        ribbon.rotation.z = -0.15 + Math.sin(s * 2.2) * 0.06;
        ribbon.rotation.x = Math.sin(s * 1.8) * 0.04;

        // Shadow scaling with floating height
        shadowMesh.scale.setScalar(1 + Math.sin(s * 1.1) * 0.08);

        renderer.render(scene, camera);
      });
    };

    const pause = () => {
      if (!active) return;
      active = false;
      renderer.setAnimationLoop(null);
    };

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start : pause)(),
      { rootMargin: "120px" },
    );
    io.observe(host);

    // ── Cleanup ───────────────────────────────────────────────────────────
    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      ro.disconnect();
      io.disconnect();
      if (parentRow) {
        parentRow.removeEventListener("pointermove", onPointerMove);
        parentRow.removeEventListener("pointerenter", onPointerEnter);
        parentRow.removeEventListener("pointerleave", onPointerLeave);
      }
      frontCoverTexture?.dispose();
      book.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry.dispose();
          (Array.isArray(obj.material) ? obj.material : [obj.material])
            .forEach((m) => {
              m.map?.dispose();
              m.dispose();
            });
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [color, theme, zhTitle, title, no]);

  return <div ref={hostRef} className="bss-book-canvas-host" />;
}
