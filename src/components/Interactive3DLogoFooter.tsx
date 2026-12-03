import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Interactive3DLogoFooterProps {
  modelUrl: string;
}

function createGlowTexture(colorHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, colorHex);
    grad.addColorStop(0.35, 'rgba(237, 214, 164, 0.45)');
    grad.addColorStop(1, 'rgba(237, 214, 164, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Interactive3DLogoFooter({ modelUrl }: Interactive3DLogoFooterProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !modelUrl) return;

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 380);
    const aspect = width / height;

    const camera = new THREE.PerspectiveCamera(32, aspect, 0.1, 100);
    const getResponsiveZ = (asp: number) => (asp < 1.1 ? 8.2 : asp < 1.6 ? 6.0 : 4.85);
    camera.position.set(0, 0.18, getResponsiveZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Aesthera Wordmark');

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Multi-point warm atelier lighting rig
    const ambient = new THREE.AmbientLight('#fff4de', 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff8eb', 2.8);
    keyLight.position.set(3.2, 4.2, 5.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#edd5a4', 1.45);
    fillLight.position.set(-4.5, 1.8, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#d8ab54', 2.3);
    rimLight.position.set(-2.5, -2.5, -4.2);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight('#e8c16f', 1.2, 7);
    underGlow.position.set(0, -1.1, 0.6);
    scene.add(underGlow);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.72;
    controls.minPolarAngle = Math.PI * 0.24;
    controls.maxPolarAngle = Math.PI * 0.76;

    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.cursor = 'grab';

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const wordmarkGroup = new THREE.Group();
    stageGroup.add(wordmarkGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const wordmarkMaterials: THREE.MeshStandardMaterial[] = [];

    // 1. Delicate Cartier-inspired counter-rotating brushed-gold orbital halos
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#e5c174',
      metalness: 0.96,
      roughness: 0.16,
      transparent: true,
      opacity: 0.72,
    });
    const outerRingGeo = new THREE.TorusGeometry(2.35, 0.0085, 16, 160);
    const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
    outerRing.rotation.set(Math.PI * 0.42, Math.PI * 0.08, 0);
    stageGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.92, 0.006, 16, 140);
    const innerRing = new THREE.Mesh(innerRingGeo, ringMat);
    innerRing.rotation.set(-Math.PI * 0.36, -Math.PI * 0.12, 0.2);
    stageGroup.add(innerRing);
    disposables.push(ringMat, outerRingGeo, innerRingGeo);

    // 2. Click-to-shimmer expanding golden pulse halo
    const pulseMat = new THREE.MeshBasicMaterial({
      color: '#f3ddab',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const pulseGeo = new THREE.RingGeometry(0.95, 1.0, 96);
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    pulseMesh.rotation.x = Math.PI * 0.5;
    pulseMesh.position.y = -0.62;
    stageGroup.add(pulseMesh);
    disposables.push(pulseMat, pulseGeo);

    // 3. Soft golden floor caustic aura beneath the sculpture
    const glowTex = createGlowTexture('rgba(243, 221, 171, 0.9)');
    const floorMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const floorGeo = new THREE.PlaneGeometry(4.6, 2.2);
    const floorGlow = new THREE.Mesh(floorGeo, floorMat);
    floorGlow.rotation.x = -Math.PI * 0.5;
    floorGlow.position.y = -0.78;
    stageGroup.add(floorGlow);
    disposables.push(glowTex, floorMat, floorGeo);

    // 4. Floating champagne-gold dust motes drifting in 3D depth
    const particleCount = 110;
    const pPositions = new Float32Array(particleCount * 3);
    const pPhases = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.4 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      pPositions[i * 3] = Math.cos(theta) * radius * 1.15;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.85;
      pPositions[i * 3 + 2] = Math.sin(theta) * radius * 0.75;
      pPhases[i] = Math.random() * Math.PI * 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const moteTex = createGlowTexture('rgba(255, 241, 206, 1)');
    const particleMat = new THREE.PointsMaterial({
      map: moteTex,
      size: 0.075,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    stageGroup.add(particles);
    disposables.push(particleGeo, moteTex, particleMat);

    // 5. Load exact 3D beveled Aesthera GLB wordmark
    const normalizeAndMountModel = (model: THREE.Object3D) => {
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const scale = 3.7 / maxDim;

      model.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mat = (obj as THREE.Mesh).material;
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.emissive = new THREE.Color('#c79b44');
            mat.emissiveIntensity = 0.08;
            wordmarkMaterials.push(mat);
          }
        }
      });

      model.position.sub(center);
      const wrapper = new THREE.Group();
      wrapper.add(model);
      wrapper.scale.setScalar(scale);

      wordmarkGroup.clear();
      wordmarkGroup.add(wrapper);
    };

    const gltfLoader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    gltfLoader.setDRACOLoader(dracoLoader);

    gltfLoader.load(modelUrl, (gltf) => {
      normalizeAndMountModel(gltf.scene);
      dracoLoader.dispose();
    });

    // Cursor parallax & click-to-shimmer pulse state
    const pointerTarget = { x: 0, y: 0 };
    let shimmerEnergy = 0;
    let pulseProgress = 1;
    let downPos = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointerTarget.x = nx;
      pointerTarget.y = ny;
    };

    const handlePointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    const handlePointerUp = (e: PointerEvent) => {
      renderer.domElement.style.cursor = 'grab';
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      // Trigger kinetic golden shimmer pulse on tap/click (not drag)
      if (dist < 6) {
        shimmerEnergy = 1.0;
        pulseProgress = 0;
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });

    let animId: number | null = null;
    let isVisible = true;
    const startMs = performance.now();

    const animate = () => {
      if (!isVisible) {
        animId = null;
        return;
      }
      const t = (performance.now() - startMs) * 0.001;

      // Gentle float + cursor parallax tilt on stage
      wordmarkGroup.position.y = Math.sin(t * 1.25) * 0.045;
      stageGroup.rotation.x += (pointerTarget.y * 0.07 - stageGroup.rotation.x) * 0.06;

      // Counter-rotating orbital gold rings
      outerRing.rotation.z = t * 0.14;
      innerRing.rotation.z = -t * 0.21;
      innerRing.rotation.x = -Math.PI * 0.36 + Math.sin(t * 0.45) * 0.06;

      // Laminar drifting motes
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const phase = pPhases[i];
        posAttr.array[i * 3 + 1] += Math.sin(t * 0.9 + phase) * 0.0008;
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = t * 0.05;

      // Key light sweep + click shimmer decay
      const lightX = pointerTarget.x * 5.8 + Math.sin(t * 0.6) * 0.8;
      const lightY = 2.4 + pointerTarget.y * 3.0;
      keyLight.position.x += (lightX - keyLight.position.x) * 0.08;
      keyLight.position.y += (lightY - keyLight.position.y) * 0.08;

      if (shimmerEnergy > 0.005) {
        shimmerEnergy *= 0.93;
        keyLight.intensity = 2.8 + shimmerEnergy * 3.2;
        underGlow.intensity = 1.2 + shimmerEnergy * 2.4;
        wordmarkMaterials.forEach((m) => {
          m.emissiveIntensity = 0.08 + shimmerEnergy * 0.65;
        });
      }

      if (pulseProgress < 1) {
        pulseProgress = Math.min(1, pulseProgress + 0.024);
        const s = 0.5 + pulseProgress * 2.8;
        pulseMesh.scale.setScalar(s);
        pulseMat.opacity = (1 - pulseProgress) * 0.55;
      }

      controls.update();
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (animId === null && isVisible) {
        animId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) startLoop();
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 260);
      const asp = w / h;
      camera.aspect = asp;
      camera.position.z = getResponsiveZ(asp);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    startLoop();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      observer.disconnect();
      resizeObserver.disconnect();
      dracoLoader.dispose();
      controls.dispose();
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl]);

  return (
    <div
      ref={mountRef}
      className="relative z-10 h-screen min-h-[560px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
    />
  );
}
