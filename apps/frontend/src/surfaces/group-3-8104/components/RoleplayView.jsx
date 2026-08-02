import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Icon from "../../../shared/components/ui/Icon.jsx";
import { pauseIcon, playIcon } from "../../../shared/components/ui/iconPaths.js";

const PROFILE_COLORS = {
  bai: 0x2f9e6e,
  cafeServer: 0x3a7bd5,
  liu: 0x26466d,
  restaurantServer: 0xc9742a,
  teacherWang: 0x8a5bd6,
  wang: 0xd5548a,
};

const SPEAK_PHASE = 0.14;

function buildHumanoid(color, nameLabel) {
  const group = new THREE.Group();
  const bodyMaterial = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.08 });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x20242b, roughness: 0.7 });
  const skinMaterial = new THREE.MeshStandardMaterial({ color: 0xd9a06a, roughness: 0.6 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.72, 0.3), bodyMaterial);
  torso.position.y = 1.06;
  group.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), skinMaterial);
  head.position.y = 1.62;
  group.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.245, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), darkMaterial);
  hair.position.y = 1.7;
  group.add(hair);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.36, 1.34, 0);
  const leftArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.14), bodyMaterial);
  leftArmMesh.position.y = -0.31;
  leftArm.add(leftArmMesh);
  group.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.36, 1.34, 0);
  const rightArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.14), bodyMaterial);
  rightArmMesh.position.y = -0.31;
  rightArm.add(rightArmMesh);
  group.add(rightArm);

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.62, 0.17), darkMaterial);
  leftLeg.position.set(-0.14, 0.31, 0);
  group.add(leftLeg);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.62, 0.17), darkMaterial);
  rightLeg.position.set(0.14, 0.31, 0);
  group.add(rightLeg);

  const label = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  label.scale.set(1.8, 0.5, 1);
  label.position.y = 2.05;
  group.add(label);

  group.userData = { label, nameLabel, leftArm, rightArm, bodyMaterial };
  return group;
}

function makeLabelTexture(text, language) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 140;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.font = "700 44px system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#ffffff";
  context.shadowColor = "rgba(0,0,0,0.75)";
  context.shadowBlur = 14;
  context.fillText(text, 256, 70);
  context.shadowBlur = 0;
  if (language === "th") {
    context.fillStyle = "rgba(255,255,255,0.72)";
    context.font = "600 30px system-ui, sans-serif";
    context.fillText("คุณ", 256, 120);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function RolePicker({ characters = {}, language = "th", onCancel, onPick, scene = null, text = {} }) {
  const profileName = (profile) => ({ th: profile.nameTh, zh: profile.hanzi, en: profile.nameEn || profile.pinyin }[language]);
  const note = (entry) => ({ th: entry.noteTh, zh: entry.noteZh, en: entry.noteEn }[language]);

  return (
    <div className="g3-role-picker-backdrop" role="presentation">
      <div className="g3-role-picker" role="dialog" aria-modal="true" aria-labelledby="g3-role-picker-title">
        <header><span aria-hidden="true" /><h2 id="g3-role-picker-title">{text.rolePickerTitle || "เลือกบทบาท"}</h2></header>
        <p>{text.rolePickerBody || "เลือกตัวละครที่คุณจะเล่นเป็น จากนั้นเข้าโหมดจำลอง 3D มุมมองของตัวละครนั้น"}</p>
        <div className="g3-role-picker-grid">
          {(scene?.characters || []).map((entry) => {
            const profile = characters[entry.profile];
            if (!profile) return null;
            return (
              <button type="button" className="g3-role-picker-card" key={entry.role} onClick={() => onPick(entry.role)}>
                <span className="g3-role-picker-badge">{text.roleplayRole || "บทบาท"} {entry.role}</span>
                {profile.image && <img className="g3-role-picker-avatar" src={profile.image} alt="" width="128" height="128" decoding="async" />}
                <strong>{profileName(profile)}</strong>
                <em>{profile.hanzi} · {profile.pinyin}</em>
                {note(entry) && <small>{note(entry)}</small>}
              </button>
            );
          })}
        </div>
        <p className="g3-role-picker-note">{text.rolePickerNote || "ลากเมาส์เพื่อหมุนมุมมอง · กด F เพื่อเล่น/หยุด"}</p>
        <div className="g3-role-picker-cancel">
          <button type="button" onClick={onCancel}>{text.cancel || "ยกเลิก"}</button>
        </div>
      </div>
    </div>
  );
}

export function RoleplayView({
  language = "th",
  lineIndex = -1,
  lines = [],
  onExit,
  onTogglePlayback,
  role = "A",
  scene = null,
  status = "paused",
  text = {},
}) {
  const mountRef = useRef(null);
  const bubbleRef = useRef(null);
  const statusRef = useRef({ lineIndex: -1, status });
  const sceneData = useMemo(() => {
    if (!scene) return { background: null, roles: [], lines: [] };
    const speakerProfiles = new Map();
    (scene.roles || []).forEach((entry) => speakerProfiles.set(entry.role, entry.profile));
    return { background: scene.image || null, roles: scene.roles || [], lines };
  }, [scene, lines]);

  const roleProfile = useMemo(() => {
    const entry = (sceneData.roles || []).find((item) => item.role === role);
    return entry ? entry.profile : "wang";
  }, [sceneData.roles, role]);
  const otherRole = role === "A" ? "B" : "A";
  const otherProfile = useMemo(() => {
    const entry = (sceneData.roles || []).find((item) => item.role === otherRole);
    return entry ? entry.profile : "wang";
  }, [sceneData.roles, otherRole]);

  const isPlaying = status === "playing";

  useEffect(() => {
    statusRef.current.lineIndex = lineIndex;
  }, [lineIndex]);

  useEffect(() => {
    statusRef.current.status = status;
  }, [status]);

  const rafRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const bubble = bubbleRef.current;
    if (!mount || !bubble) return undefined;

    let disposed = false;
    let yaw = role === "A" ? Math.PI : 0;
    let pitch = 0.06;
    const orbit = { yaw, pitch };
    let pointerDown = null;
    const touchYaw = { value: yaw };

    const scene3d = new THREE.Scene();
    scene3d.background = new THREE.Color(0x0f1216);

    const camera = new THREE.PerspectiveCamera(52, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 1.6, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);
    canvasRef.current = renderer.domElement;

    scene3d.fog = new THREE.Fog(0x0f1216, 9, 22);

    const hemi = new THREE.HemisphereLight(0xfff2e0, 0x2a2f3a, 0.85);
    scene3d.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0d8, 1.1);
    key.position.set(2.6, 4.4, 3.2);
    scene3d.add(key);
    const fill = new THREE.DirectionalLight(0x7fa8ff, 0.28);
    fill.position.set(-3, 2, -2.4);
    scene3d.add(fill);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(7, 48),
      new THREE.MeshStandardMaterial({ color: 0x232833, roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene3d.add(floor);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.55, 1.62, 48),
      new THREE.MeshBasicMaterial({ color: 0xd9b36a, transparent: true, opacity: 0.75 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    scene3d.add(ring);

    const selfHumanoid = buildHumanoid(PROFILE_COLORS[roleProfile] || 0xffffff, roleProfile);
    selfHumanoid.position.set(-1.15, 0, 0);
    selfHumanoid.rotation.y = Math.PI / 2;
    scene3d.add(selfHumanoid);

    const otherHumanoid = buildHumanoid(PROFILE_COLORS[otherProfile] || 0xffffff, otherProfile);
    otherHumanoid.position.set(1.15, 0, 0);
    otherHumanoid.rotation.y = -Math.PI / 2;
    scene3d.add(otherHumanoid);

    const labelMaterial = new THREE.SpriteMaterial({
      map: makeLabelTexture(text.youLabel || "คุณ", language),
      transparent: true,
      depthTest: false,
    });
    selfHumanoid.userData.label.material = labelMaterial;

    let backgroundSprite = null;
    if (sceneData.background) {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");
      loader.load(
        sceneData.background,
        (tex) => {
          if (disposed) return;
          tex.colorSpace = THREE.SRGBColorSpace;
          const scaleX = 14.4;
          const scaleY = 5.2;
          const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, opacity: 0.9 }));
          sprite.scale.set(scaleX, scaleY, 1);
          sprite.position.set(0, 1.1, -6.5);
          scene3d.add(sprite);
          backgroundSprite = sprite;
        },
        undefined,
        () => {}
      );
    }

    const bubbleBase = new THREE.Object3D();
    bubbleBase.position.set(1.15, 1.95, 0);
    scene3d.add(bubbleBase);

    const updateBubble = () => {
      const state = statusRef.current;
      const current = lines[state.lineIndex];
      if (!current || !bubble) return;
      const isSelf = current.role === role;
      bubbleBase.position.set(isSelf ? -1.15 : 1.15, 1.95, 0);
      const projected = bubbleBase.position.clone().project(camera);
      if (projected.z > 1) {
        bubble.style.opacity = "0";
        return;
      }
      const x = (projected.x * 0.5 + 0.5) * mount.clientWidth;
      const y = (-projected.y * 0.5 + 0.5) * mount.clientHeight;
      bubble.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
      bubble.style.opacity = "1";
      const cx = mount.clientWidth / 2;
      const targetX = isSelf ? cx - x : cx - x;
      bubble.style.visibility = Math.abs(targetX) > cx + 80 ? "hidden" : "visible";
    };

    const animate = () => {
      if (disposed) return;
      const now = performance.now();
      const state = statusRef.current;
      const current = lines[state.lineIndex];

      const speakingSelf = Boolean(current && current.role === role && state.status === "playing");
      const speakingOther = Boolean(current && current.role !== role && state.status === "playing");

      [selfHumanoid, otherHumanoid].forEach((humanoid, index) => {
        const speaking = index === 0 ? speakingSelf : speakingOther;
        const arm = speaking ? humanoid.userData.rightArm : null;
        if (arm) {
          const wave = Math.sin(now * 0.006) * 0.5;
          arm.rotation.z = -0.5 + (speaking ? wave : 0);
        }
        const bob = speaking ? Math.sin(now * 0.009) * 0.05 : 0;
        humanoid.position.y = bob;
        const glow = speaking ? 0.92 : 0.32;
        humanoid.userData.bodyMaterial.emissive = new THREE.Color(speaking ? (PROFILE_COLORS[index === 0 ? roleProfile : otherProfile] || 0xffffff) : 0x000000);
        humanoid.userData.bodyMaterial.emissiveIntensity = speaking ? 0.24 : 0;
        humanoid.userData.bodyMaterial.needsUpdate = true;
        if (humanoid.userData.label.material.map) {
          humanoid.userData.label.material.opacity = index === 0 ? 0.95 : 0.6;
          humanoid.userData.label.material.needsUpdate = true;
        }
      });

      const target = new THREE.Vector3(0, 1.25, 0);
      const radius = 5.6;
      const cosPitch = Math.cos(orbit.pitch);
      camera.position.set(
        target.x + radius * cosPitch * Math.sin(orbit.yaw),
        target.y + radius * Math.sin(orbit.pitch),
        target.z + radius * cosPitch * Math.cos(orbit.yaw)
      );
      camera.lookAt(target);
      updateBubble();
      renderer.render(scene3d, camera);
      rafRef.current = window.requestAnimationFrame(animate);
    };

    const onPointerDown = (event) => {
      pointerDown = { x: event.clientX, y: event.clientY, yaw: orbit.yaw, pitch: orbit.pitch };
      mount.setPointerCapture?.(event.pointerId);
    };
    const onPointerMove = (event) => {
      if (!pointerDown) return;
      const dx = event.clientX - pointerDown.x;
      const dy = event.clientY - pointerDown.y;
      orbit.yaw = pointerDown.yaw - dx * 0.0055;
      orbit.pitch = Math.max(-0.4, Math.min(1.1, pointerDown.pitch + dy * 0.004));
    };
    const onPointerUp = () => {
      pointerDown = null;
    };
    const onWheel = (event) => {
      orbit.pitch = Math.max(-0.4, Math.min(1.1, orbit.pitch + event.deltaY * 0.001));
    };

    mount.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    mount.addEventListener("wheel", onWheel, { passive: true });

    const onResize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize);

    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafRef.current);
      mount.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      mount.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      scene3d.traverse((object) => {
        if (object.isMesh) {
          object.geometry?.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((m) => m.dispose());
          else material?.dispose();
        }
        if (object.isSprite) object.material?.dispose();
      });
      if (labelMaterial.map) labelMaterial.map.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [language, lines, otherProfile, role, roleProfile, sceneData.background, text.youLabel]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const key = (event.key || "").toLowerCase();
      if (key === "f" && !event.repeat) onTogglePlayback();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onTogglePlayback]);

  const currentLine = lineIndex >= 0 ? lines[lineIndex] : null;

  return (
    <section className="g3-roleplay" aria-label={text.roleplayView || "Roleplay view"}>
      <div className="g3-roleplay-stage" ref={mountRef} />
      <div className="g3-roleplay-bubble" ref={bubbleRef} role="status" aria-live="polite">
        {currentLine && (
          <>
            <strong>{currentLine.hanzi}</strong>
            <em>{currentLine.pinyin}</em>
            <small>{currentLine[language] || currentLine.th}</small>
          </>
        )}
      </div>
      <header className="g3-roleplay-top">
        <span className="g3-roleplay-role">{role}</span>
        <span className="g3-roleplay-hint">{text.dragToLook || "ลากเพื่อหมุนมุมมอง"}</span>
        <button type="button" className="g3-roleplay-exit" onClick={onExit}>
          {text.exitRoleplay || "ออก"}
        </button>
      </header>
      <footer className="g3-roleplay-bar">
        <button type="button" className="g3-roleplay-play" onClick={onTogglePlayback} aria-label={isPlaying ? text.pausePlayback : text.resumePlayback}>
          <Icon paths={isPlaying ? pauseIcon : playIcon} />
        </button>
        <span className="g3-roleplay-f">{text.pressF || "F"}</span>
      </footer>
    </section>
  );
}
