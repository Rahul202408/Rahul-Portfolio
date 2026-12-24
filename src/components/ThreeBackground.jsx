import { useEffect, useRef } from "react";
import * as THREE from "three";

function createSoftParticleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.35, "rgba(200, 240, 255, 0.7)");
  grad.addColorStop(1, "rgba(200, 240, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentRef = mountRef.current;
    if (!currentRef) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060b16, 0.022);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(0, 5.5, 26);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    currentRef.appendChild(renderer.domElement);

    // Glacial Atmospheric Lighting
    const ambientLight = new THREE.AmbientLight(0x7dd3fc, 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(18, 28, 16);
    scene.add(keyLight);

    const rimLightCyan = new THREE.PointLight(0x06b6d4, 4.5, 70);
    rimLightCyan.position.set(-16, 8, 10);
    scene.add(rimLightCyan);

    const rimLightViolet = new THREE.PointLight(0x818cf8, 3.5, 70);
    rimLightViolet.position.set(16, 4, -12);
    scene.add(rimLightViolet);

    // 1. Low-Poly Crystalline Glacial Mountain Terrain
    const segX = isMobile ? 32 : 48;
    const segY = isMobile ? 24 : 36;
    const terrainGeom = new THREE.PlaneGeometry(130, 95, segX, segY);
    terrainGeom.rotateX(-Math.PI / 2);

    const posAttr = terrainGeom.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);

      // Multi-octave crystalline peaks (higher on sides, valley in center)
      const valley = Math.min(Math.abs(x) / 22, 1.4);
      const ridge1 = Math.sin(x * 0.11) * Math.cos(z * 0.12) * 5.2;
      const ridge2 = Math.sin(x * 0.27 + z * 0.19) * 2.1;
      const ridge3 = Math.cos(x * 0.5 - z * 0.4) * 0.85;
      const height = (ridge1 + ridge2 + ridge3) * (0.45 + valley * 0.75);

      posAttr.setY(i, height - 7.5);
    }
    terrainGeom.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x0f1f3a,
      emissive: 0x041022,
      roughness: 0.35,
      metalness: 0.65,
      flatShading: true,
    });
    const terrainMesh = new THREE.Mesh(terrainGeom, terrainMat);
    terrainMesh.position.set(0, -1, -18);
    scene.add(terrainMesh);

    // Subtle icy edge wireframe overlay on terrain for crisp crystalline facets
    const terrainWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const terrainWire = new THREE.Mesh(terrainGeom, terrainWireMat);
    terrainWire.position.copy(terrainMesh.position);
    terrainWire.position.y += 0.03;
    scene.add(terrainWire);

    // 2. Floating Faceted Ice-Crystal Shards
    const shardGeom = new THREE.OctahedronGeometry(1, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.85,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });

    const shardCount = isMobile ? 10 : 18;
    const shards = [];
    for (let i = 0; i < shardCount; i++) {
      const shard = new THREE.Mesh(shardGeom, shardMat);
      const scaleX = 0.45 + Math.random() * 0.9;
      const scaleY = 1.2 + Math.random() * 2.1;
      shard.scale.set(scaleX, scaleY, scaleX);

      const baseX = (Math.random() - 0.5) * 44;
      const baseY = 0.5 + Math.random() * 11;
      const baseZ = -4 - Math.random() * 34;

      shard.position.set(baseX, baseY, baseZ);
      shard.rotation.set(
        Math.random() * 0.5,
        Math.random() * Math.PI,
        Math.random() * 0.4
      );

      scene.add(shard);
      shards.push({
        mesh: shard,
        baseY,
        speed: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.35,
      });
    }

    // 3. Atmospheric Ice-Dust / Snow Particles
    const particleTexture = createSoftParticleTexture();
    const snowCount = isMobile ? 300 : 600;
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount * 3; i += 3) {
      snowPos[i] = (Math.random() - 0.5) * 70;
      snowPos[i + 1] = Math.random() * 30 - 5;
      snowPos[i + 2] = (Math.random() - 0.5) * 60 - 5;
    }

    const snowGeom = new THREE.BufferGeometry();
    snowGeom.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));

    const snowMat = new THREE.PointsMaterial({
      size: 0.35,
      map: particleTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const snowMesh = new THREE.Points(snowGeom, snowMat);
    scene.add(snowMesh);

    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Float and slowly spin crystalline ice shards
        for (const s of shards) {
          s.mesh.position.y = s.baseY + Math.sin(t * s.speed + s.phase) * 0.75;
          s.mesh.rotation.y += s.rotSpeed * 0.016;
        }

        // Gentle snowfall drift
        const snowAttr = snowGeom.attributes.position;
        for (let i = 0; i < snowAttr.count; i++) {
          let y = snowAttr.getY(i) - 0.025;
          if (y < -6) y = 24;
          snowAttr.setY(i, y);
        }
        snowAttr.needsUpdate = true;

        // Smooth camera glide on scroll + mouse parallax
        const targetX = mouseX * 2.6;
        const targetY = 5.5 - mouseY * 1.4 - scrollProgress * 2.2;
        const targetZ = 26 - scrollProgress * 12;

        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (targetY - camera.position.y) * 0.04;
        camera.position.z += (targetZ - camera.position.z) * 0.04;
        camera.lookAt(mouseX * 1.2, 1.5 - scrollProgress * 1.5, -16);
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (currentRef && renderer.domElement && currentRef.contains(renderer.domElement)) {
        currentRef.removeChild(renderer.domElement);
      }

      terrainGeom.dispose();
      terrainMat.dispose();
      terrainWireMat.dispose();
      shardGeom.dispose();
      shardMat.dispose();
      snowGeom.dispose();
      snowMat.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
