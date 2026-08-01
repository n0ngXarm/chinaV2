import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Icon from "../ui/Icon.jsx";
import { arrowRightIcon, bookOpenIcon, handPointerIcon } from "../ui/iconPaths.js";
import { getBrowserAdaptiveThreePolicy } from "../../lib/adaptive-performance.js";

function disposeMaterial(material) {
  if (!material) return;
  for (const value of Object.values(material)) {
    if (value?.isTexture) value.dispose();
  }
  material.dispose?.();
}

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
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {}
}

function playSelectSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  activateAudio();
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(260, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(580, ctx.currentTime + 0.22);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.22);
    osc.start();
    osc.stop(ctx.currentTime + 0.22);
  } catch {}
}

function createBookTexture(book, theme) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 576;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
  const lightTheme = theme === "light";
  const accent = new THREE.Color(book.color);
  const paleAccent = accent.clone().lerp(new THREE.Color("#f4ead7"), 0.76).getStyle();

  gradient.addColorStop(0, lightTheme ? accent.clone().multiplyScalar(0.72).getStyle() : "rgba(0,0,0,.38)");
  gradient.addColorStop(0.1, lightTheme ? paleAccent : book.color);
  gradient.addColorStop(0.86, lightTheme ? "#fffaf0" : book.color);
  gradient.addColorStop(1, lightTheme ? accent.clone().multiplyScalar(0.8).getStyle() : "rgba(0,0,0,.42)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = lightTheme ? book.color : "rgba(249,231,193,.72)";
  context.lineWidth = 5;
  context.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
  context.strokeStyle = lightTheme ? `${book.color}66` : "rgba(249,231,193,.28)";
  context.lineWidth = 2;
  context.strokeRect(37, 37, canvas.width - 74, canvas.height - 74);

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = lightTheme ? "#2e241c" : "#f8e9c9";
  context.font = '900 46px "Noto Serif SC", serif';
  const titleChars = Array.from(book.zhTitle || book.title || "书").slice(0, 6);
  const startY = 218 - ((titleChars.length - 1) * 49) / 2;
  titleChars.forEach((character, index) => {
    context.fillText(character, canvas.width / 2, startY + index * 49);
  });

  context.fillStyle = lightTheme ? "rgba(70,52,38,.82)" : "rgba(248,233,201,.88)";
  context.font = '700 25px "Noto Sans Thai", sans-serif';
  context.fillText(String(book.thTitle || "บทเรียน").slice(0, 20), canvas.width / 2, 467);

  context.fillStyle = lightTheme ? book.color : "#221912";
  context.beginPath();
  context.arc(canvas.width / 2, 82, 35, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = lightTheme ? "rgba(255,250,240,.9)" : "rgba(248,233,201,.8)";
  context.lineWidth = 4;
  context.stroke();
  context.fillStyle = "#fff3d9";
  context.font = '900 29px "Noto Serif SC", serif';
  context.fillText(String(book.no || "书"), canvas.width / 2, 84);

  context.fillStyle = lightTheme ? "rgba(70,52,38,.58)" : "rgba(248,233,201,.68)";
  context.font = '700 14px "Inter", sans-serif';
  context.fillText("HUAYUN", canvas.width / 2, 520);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createPageTexture(book, theme) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 576;
  const context = canvas.getContext("2d");
  const paper = context.createLinearGradient(0, 0, canvas.width, 0);
  const lightTheme = theme === "light";

  paper.addColorStop(0, lightTheme ? "#d9caa8" : "#343536");
  paper.addColorStop(0.08, lightTheme ? "#f4ead2" : "#454545");
  paper.addColorStop(0.88, lightTheme ? "#f7edd8" : "#4d4c4a");
  paper.addColorStop(1, lightTheme ? "#cdbc99" : "#303132");
  context.fillStyle = paper;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = lightTheme ? "rgba(115,77,42,.3)" : "rgba(212,168,83,.28)";
  context.lineWidth = 3;
  context.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  context.fillStyle = book.color;
  context.fillRect(48, 56, 70, 7);

  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillStyle = lightTheme ? "#31271f" : "#f4ead7";
  context.font = '900 40px "Noto Serif SC", serif';
  context.fillText(String(book.zhTitle || book.title || "学习").slice(0, 7), 48, 122);
  context.fillStyle = lightTheme ? "#6d5540" : "#d2c9bb";
  context.font = '700 22px "Noto Sans Thai", sans-serif';
  context.fillText(String(book.thTitle || "บทเรียน").slice(0, 22), 48, 162);

  context.strokeStyle = lightTheme ? "rgba(87,64,43,.2)" : "rgba(212,168,83,.16)";
  context.lineWidth = 2;
  for (let index = 0; index < 8; index += 1) {
    const y = 216 + index * 37;
    context.beginPath();
    context.moveTo(48, y);
    context.lineTo(index % 3 === 2 ? 286 : 336, y);
    context.stroke();
  }

  context.fillStyle = lightTheme ? "rgba(70,49,32,.76)" : "rgba(246,238,224,.82)";
  context.font = '600 18px "Noto Serif SC", serif';
  const itemLabels = (book.items || []).slice(0, 3).map((item) => item.label);
  itemLabels.forEach((label, index) => {
    context.fillText(`${index + 1}. ${String(label).slice(0, 18)}`, 54, 252 + index * 70);
  });

  context.textAlign = "center";
  context.fillStyle = book.color;
  context.beginPath();
  context.arc(canvas.width / 2, 488, 34, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#fff3d9";
  context.font = '900 28px "Noto Serif SC", serif';
  context.fillText(String(book.no || "书"), canvas.width / 2, 498);
  context.fillStyle = lightTheme ? "#766047" : "#c2b9ab";
  context.font = '600 15px "Noto Sans Thai", sans-serif';
  context.fillText("华韵学堂 · HUAYUN", canvas.width / 2, 548);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function markBookMeshes(object, bookId, targets) {
  object.traverse((child) => {
    if (!child.isMesh) return;
    child.userData.bookId = bookId;
    child.castShadow = true;
    child.receiveShadow = true;
    targets.push(child);
  });
}

function createBook(book, width, height, depth, targets, theme) {
  const group = new THREE.Group();
  const lightTheme = theme === "light";
  const coverTexture = createBookTexture(book, theme);
  const pageTexture = createPageTexture(book, theme);
  const pageEdgeMaterial = new THREE.MeshStandardMaterial({ color: lightTheme ? 0xdbcba8 : 0x5a5956, roughness: 0.94 });
  const pageFaceMaterial = new THREE.MeshStandardMaterial({ map: pageTexture, color: 0xffffff, roughness: 0.96 });
  const edgeMaterial = new THREE.MeshStandardMaterial({ color: new THREE.Color(book.color).multiplyScalar(0.68), roughness: 0.7 });
  const coverMaterial = new THREE.MeshStandardMaterial({
    map: coverTexture,
    color: 0xffffff,
    roughness: 0.64,
    metalness: 0.03,
    side: THREE.DoubleSide,
  });
  const insideMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(book.color).multiplyScalar(0.58),
    roughness: 0.78,
  });
  const insidePageMaterial = new THREE.MeshStandardMaterial({ map: pageTexture, color: 0xffffff, roughness: 0.96 });

  const pages = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.08, height - 0.08, Math.max(0.04, depth - 0.1)),
    [pageEdgeMaterial, pageEdgeMaterial, pageEdgeMaterial, pageEdgeMaterial, pageFaceMaterial, pageEdgeMaterial],
  );
  pages.position.z = -0.005;
  group.add(pages);

  const backCover = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.045), edgeMaterial);
  backCover.position.z = -depth / 2 - 0.008;
  group.add(backCover);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.07, height, depth + 0.05), edgeMaterial.clone());
  spine.position.x = -width / 2 + 0.035;
  group.add(spine);

  const coverPivot = new THREE.Group();
  coverPivot.position.set(-width / 2, 0, depth / 2 + 0.015);
  const frontCover = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, 0.045),
    [insideMaterial, insideMaterial, insideMaterial, insideMaterial, coverMaterial, insidePageMaterial],
  );
  frontCover.position.x = width / 2;
  coverPivot.add(frontCover);
  group.add(coverPivot);

  group.userData = {
    bookId: book.id,
    coverPivot,
    homeX: 0,
    homeY: 0.08,
    bookWidth: width,
  };
  markBookMeshes(group, book.id, targets);
  return group;
}

export default function ThreeBookshelf({ books, activeId, onSelectBook, language, theme = "light" }) {
  const hostRef = useRef(null);
  const activeIdRef = useRef(activeId);
  const selectRef = useRef(onSelectBook);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [scrollFocusId, setScrollFocusId] = useState(null);

  const booksRef = useRef(books);
  useEffect(() => {
    booksRef.current = books;
  }, [books]);

  const bookSignature = useMemo(
    () => JSON.stringify(books.map((book) => [book.id, book.color, book.zhTitle, book.thTitle, book.no, book.progress])),
    [books],
  );
  const activeBook = books.find((book) => String(book.id) === String(activeId)) ?? null;

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    selectRef.current = onSelectBook;
  }, [onSelectBook]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    setReady(false);
    setUnavailable(false);
    const policy = getBrowserAdaptiveThreePolicy();
    if (!policy.allowDecorativeWebGL) {
      setUnavailable(true);
      return undefined;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 30);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const bookTargets = [];
    const bookGroups = [];
    let renderer;
    let resizeObserver;
    let intersectionObserver;
    let visible = true;
    let disposed = false;
    let hoveredBookId = null;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !policy.mobile,
        powerPreference: policy.mobile ? "low-power" : "high-performance",
      });
    } catch (error) {
      console.info("3D books unavailable; using accessible book controls.", error);
      setUnavailable(true);
      return undefined;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !policy.mobile;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.className = "three-shelf-webgl";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    camera.position.set(0, 0.08, 8);
    camera.lookAt(0, 0.08, 0);

    const lightTheme = theme === "light";
    const hemisphere = new THREE.HemisphereLight(lightTheme ? 0xfff6e5 : 0xf7dfb0, lightTheme ? 0x6a513b : 0x24170f, lightTheme ? 2.65 : 2.35);
    scene.add(hemisphere);
    const keyLight = new THREE.DirectionalLight(lightTheme ? 0xfff3dc : 0xffe7bd, lightTheme ? 3.8 : 3.4);
    keyLight.position.set(3.5, 5, 7);
    keyLight.castShadow = renderer.shadowMap.enabled;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xc24e36, 16, 20, 2);
    rimLight.position.set(-6, 1.5, 5);
    scene.add(rimLight);
    const goldLight = new THREE.PointLight(0xe6b85f, 14, 20, 2);
    goldLight.position.set(6, -1.5, 4);
    scene.add(goldLight);

    const shelfPlank = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.16, 0.72),
      new THREE.MeshStandardMaterial({ color: lightTheme ? 0x9a6944 : 0x55311f, roughness: 0.74, metalness: 0.02 }),
    );
    shelfPlank.position.set(0, -0.96, -0.02);
    shelfPlank.receiveShadow = true;
    // scene.add(shelfPlank);
    const shelfLip = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.11, 0.13),
      new THREE.MeshStandardMaterial({ color: lightTheme ? 0x684127 : 0x2e190f, roughness: 0.68 }),
    );
    shelfLip.position.set(0, -0.86, 0.32);
    shelfLip.receiveShadow = true;
    // scene.add(shelfLip);

    books.forEach((book, index) => {
      const width = 1.2;
      const height = 1.8 + (index % 3) * 0.035;
      const depth = 0.18;
      const bookGroup = createBook(book, width, height, depth, bookTargets, theme);
      bookGroup.rotation.x = -0.018;
      bookGroups.push(bookGroup);
      scene.add(bookGroup);
    });

    const updatePointer = (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
    };

    const findBookAtPointer = (event) => {
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(bookTargets, false)[0];
      return hit?.object?.userData?.bookId ?? null;
    };

    let prevHovered = null;
    const onPointerMove = (event) => {
      const bookId = findBookAtPointer(event);
      hoveredBookId = bookId;
      renderer.domElement.style.cursor = hoveredBookId !== null ? "pointer" : "default";

      if (hoveredBookId !== prevHovered) {
        if (hoveredBookId) {
          playHoverSound();
          const found = booksRef.current.find(b => String(b.id) === String(hoveredBookId));
          setHoveredId(found ?? null);
        } else {
          setHoveredId(null);
        }
        prevHovered = hoveredBookId;
      }
    };

    const onClick = (event) => {
      const bookId = findBookAtPointer(event);
      if (bookId !== null) {
        playSelectSound();
        selectRef.current?.(bookId);
      }
    };

    const onPointerLeave = () => {
      hoveredBookId = null;
      prevHovered = null;
      setHoveredId(null);
      renderer.domElement.style.cursor = "default";
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      const viewHeight = 3.6;
      const viewWidth = viewHeight * (width / height);
      camera.left = -viewWidth / 2;
      camera.right = viewWidth / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();

      shelfPlank.scale.x = viewWidth * 0.96;
      shelfLip.scale.x = viewWidth * 0.96;

      const slants = [-0.08, 0.06, -0.01, -0.05, 0.09];
      const slotWidth = viewWidth / Math.max(1, bookGroups.length);
      bookGroups.forEach((bookGroup, index) => {
        const slant = slants[index] ?? 0;
        const x = -viewWidth / 2 + slotWidth * (index + 0.5) + (slant * 0.15);
        bookGroup.userData.homeX = x;
        bookGroup.userData.homeRotZ = slant;
        bookGroup.position.set(x, bookGroup.userData.homeY, 0);
        bookGroup.rotation.z = slant;
      });

      renderer.setPixelRatio(policy.devicePixelRatio);
      renderer.setSize(width, height, false);
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    /* ── Scroll → camera pan ── */
    const scrollContainer = host.closest(".three-shelf-scroll") || host.parentElement;
    let scrollOffset3D = 0;

    const onScroll = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      const viewW = 3.6 * (w / h);
      scrollOffset3D = scrollContainer.scrollLeft * (viewW / w);

      if (bookGroups.length && !activeIdRef.current) {
        let bestIdx = 0;
        let bestDist = Infinity;
        bookGroups.forEach((g, idx) => {
          const d = Math.abs(g.userData.homeX - scrollOffset3D);
          if (d < bestDist) { bestDist = d; bestIdx = idx; }
        });
        const found = booksRef.current[bestIdx];
        setScrollFocusId(found?.id ?? null);
      }
    };
    scrollContainer.addEventListener("scroll", onScroll, { passive: true });

    let previousFrame = performance.now();
    let previousRender = 0;
    let loopRunning = false;
    const renderFrame = (frameTime) => {
      if (disposed || !visible || document.hidden) return;
      if (frameTime - previousRender < policy.targetFrameMs - 1) return;
      previousRender = frameTime;
      const delta = Math.min((frameTime - previousFrame) / 1000, 0.05);
      previousFrame = frameTime;
      const ease = 1 - Math.pow(0.001, delta);
      const activeIndex = bookGroups.findIndex(
        (bookGroup) => String(activeIdRef.current) === String(bookGroup.userData.bookId),
      );

      bookGroups.forEach((bookGroup, index) => {
        const selected = String(activeIdRef.current) === String(bookGroup.userData.bookId);
        const hovered = !selected && String(hoveredBookId) === String(bookGroup.userData.bookId);
        let spread = 0;
        if (activeIndex >= 0) {
          if (selected) spread = bookGroup.userData.bookWidth * 0.34;
          else if (index < activeIndex) spread = -bookGroup.userData.bookWidth * 0.52;
          else spread = bookGroup.userData.bookWidth * 0.38;
        }
        let floatY = 0;
        let floatRotZ = 0;
        if (!selected && !hovered) {
          floatY = Math.sin(frameTime * 0.0018 + index * 1.5) * 0.024;
          floatRotZ = Math.cos(frameTime * 0.0015 + index * 1.2) * 0.008;
        }

        const targetX = bookGroup.userData.homeX + spread - scrollOffset3D;
        const targetY = bookGroup.userData.homeY + (selected ? 0.16 : hovered ? 0.1 : 0) + floatY;
        const targetZ = selected ? 0.72 : hovered ? 0.24 : 0;
        const targetScale = selected ? 1.045 : hovered ? 1.025 : 1;
        bookGroup.position.x += (targetX - bookGroup.position.x) * ease;
        bookGroup.position.y += (targetY - bookGroup.position.y) * ease;
        bookGroup.position.z += (targetZ - bookGroup.position.z) * ease;
        bookGroup.scale.x += (targetScale - bookGroup.scale.x) * ease;
        bookGroup.scale.y += (targetScale - bookGroup.scale.y) * ease;
        bookGroup.scale.z += (targetScale - bookGroup.scale.z) * ease;

        const targetRotZ = (selected || hovered) ? 0 : ((bookGroup.userData.homeRotZ ?? 0) + floatRotZ);
        bookGroup.rotation.z += (targetRotZ - bookGroup.rotation.z) * ease;
        const targetCoverRotation = selected ? Math.PI * 0.88 : 0;
        bookGroup.userData.coverPivot.rotation.y += (
          targetCoverRotation - bookGroup.userData.coverPivot.rotation.y
        ) * ease;
      });

      renderer.render(scene, camera);
    };
    const stopAnimationLoop = () => {
      if (!loopRunning) return;
      renderer.setAnimationLoop(null);
      loopRunning = false;
    };
    const startAnimationLoop = () => {
      if (loopRunning || disposed || !visible || document.hidden) return;
      previousFrame = performance.now();
      previousRender = 0;
      renderer.setAnimationLoop(renderFrame);
      loopRunning = true;
    };
    const syncAnimationLoop = () => {
      if (visible && !document.hidden) startAnimationLoop();
      else stopAnimationLoop();
    };
    const onVisibilityChange = () => syncAnimationLoop();

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          syncAnimationLoop();
        },
        { rootMargin: "180px" },
      );
      intersectionObserver.observe(host);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    startAnimationLoop();

    setReady(true);

    return () => {
      disposed = true;
      scrollContainer.removeEventListener("scroll", onScroll);
      stopAnimationLoop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) object.material.forEach(disposeMaterial);
        else disposeMaterial(object.material);
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [bookSignature, language, theme]);

  return (
    <div className={`three-shelf three-shelf-${theme} ${ready ? "is-ready" : ""} ${unavailable ? "is-unavailable" : ""}`}>
      <div className="three-shelf-scroll">
        <div className="three-shelf-track" style={{ "--book-count": books.length }}>
          <div
            className="three-shelf-viewport"
            role="group"
            aria-label={language === "th" ? "หนังสือสามมิติเรียงตามหน้าปก" : "按封面排列的三维书籍"}
          >
            <div ref={hostRef} className="three-shelf-canvas" />
            <div className="three-shelf-help" aria-hidden="true">
              <Icon paths={handPointerIcon} /> {language === "th" ? "แตะหน้าปกเพื่อหยิบหนังสือ" : "点击封面拿起书本"}
            </div>
            {activeBook && (
              <div className="three-shelf-reading" aria-hidden="true" style={{ "--reading-color": activeBook.color }}>
                <b>{language === "th" ? "กำลังเปิดอ่าน" : "正在阅读"}</b>
                <span>{activeBook.zhTitle} · {activeBook.thTitle}</span>
              </div>
            )}
            {!ready && !unavailable && (
              <div className="three-shelf-loading" role="status"><span />กำลังจัดหนังสือ 3D...</div>
            )}
            {unavailable && (
              <div className="three-shelf-loading">
                <b>อุปกรณ์นี้ไม่รองรับ WebGL</b>
                <small>เลือกหนังสือจากชื่อด้านล่างได้ตามปกติ</small>
              </div>
            )}
          </div>

          <div className="three-shelf-book-index" aria-label="รายชื่อหนังสือ">
            {books.map((book) => (
              <button
                type="button"
                key={book.id}
                className={String(activeId) === String(book.id) ? "active" : (!activeId && String(scrollFocusId) === String(book.id)) ? "is-scroll-focus" : ""}
                onClick={() => onSelectBook(book.id)}
                style={{ "--book-color": book.color }}
                aria-pressed={String(activeId) === String(book.id)}
                aria-label={`${language === "th" ? "เลือก" : "选择"} ${book.title}`}
              >
                <span>{book.no}</span>
                <b>{book.thTitle}</b>
              </button>
            ))}
          </div>
        </div>
      </div>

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
    </div>
  );
}
