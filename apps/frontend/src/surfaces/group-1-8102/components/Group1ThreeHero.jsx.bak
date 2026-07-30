import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { getBrowserAdaptiveThreePolicy } from "../../../shared/lib/adaptive-performance.js";

export function Group1ThreeHero() {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const policy = getBrowserAdaptiveThreePolicy();
    let animationFrameId;
    const scene = new THREE.Scene();

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(policy.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffdfa9, 2.5);
    dirLight.position.set(3, 4, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xd85b47, 3, 10);
    pointLight.position.set(-3, -2, 3);
    scene.add(pointLight);

    const medallionGroup = new THREE.Group();

    const medalGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.22, 64);
    const medalMat = new THREE.MeshStandardMaterial({
      color: 0xd85b47,
      roughness: 0.35,
      metalness: 0.75,
    });
    const medalMesh = new THREE.Mesh(medalGeo, medalMat);
    medalMesh.rotation.x = Math.PI / 2;
    medalMesh.castShadow = true;
    medallionGroup.add(medalMesh);

    const ringGeo = new THREE.TorusGeometry(1.28, 0.05, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xe6ca94,
      roughness: 0.2,
      metalness: 0.9,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    medallionGroup.add(ringMesh);

    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#faf7f1";
    ctx.beginPath();
    ctx.arc(256, 256, 240, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#d85b47";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 256, 220, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#2b241c";
    ctx.font = 'bold 160px "Noto Serif SC", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("你", 256, 280);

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

    scene.add(medallionGroup);

    let particles;
    if (policy.allowDecorativeWebGL) {
      const particleCount = policy.particleCount;
      const particleGeo = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i += 3) {
        particlePositions[i] = (Math.random() - 0.5) * 6;
        particlePositions[i + 1] = (Math.random() - 0.5) * 6;
        particlePositions[i + 2] = (Math.random() - 0.5) * 4;
      }
      particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xd85b47,
        size: 0.04,
        transparent: true,
        opacity: 0.7,
      });
      particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);
    }

    setLoading(false);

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

    let clock = new THREE.Clock();
    let isVisible = true;

    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    });
    observer.observe(container);

    const animate = () => {
      if (!policy.allowDecorativeWebGL) {
        renderer.render(scene, camera);
        return;
      }
      
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;
      
      const elapsedTime = clock.getElapsedTime();

      medallionGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.12;

      targetRotationY = mouseX * 0.6 + Math.sin(elapsedTime * 0.8) * 0.25;
      targetRotationX = mouseY * 0.4;

      medallionGroup.rotation.y += (targetRotationY - medallionGroup.rotation.y) * 0.05;
      medallionGroup.rotation.x += (targetRotationX - medallionGroup.rotation.x) * 0.05;

      if (particles) {
        particles.rotation.y = elapsedTime * 0.05;
      }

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
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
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
    <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-[#d85b47]/20 bg-gradient-to-b from-[#fffdf9] to-[#f4ecd9] shadow-sm">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-[#7c7264]">
          <i className="fas fa-spinner fa-spin mr-2 text-[#d85b47]"></i> กำลังโหลด 3D Emblem...
        </div>
      )}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-3 right-4 text-[11px] tracking-wider text-[#d85b47]/70">
        <i className="fas fa-hand-pointer mr-1"></i> เลื่อนเมาส์เพื่อหมุนตรา 3D
      </div>
    </div>
  );
}
