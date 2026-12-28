import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

interface HeroRingSceneProps {
  className?: string;
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(255, 248, 214, 1)');
    grad.addColorStop(0.28, 'rgba(243, 229, 171, 0.85)');
    grad.addColorStop(0.55, 'rgba(212, 175, 55, 0.35)');
    grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrilliantDiamondGeometry(radius: number, height: number): THREE.BufferGeometry {
  // Proportions approximating a classic round brilliant cut (table, crown, girdle, pavilion, culet)
  const profile = [
    new THREE.Vector2(0, -height * 0.62), // culet
    new THREE.Vector2(radius * 0.99, -height * 0.03), // lower girdle
    new THREE.Vector2(radius * 1.0, height * 0.03), // upper girdle
    new THREE.Vector2(radius * 0.6, height * 0.34), // table rim
    new THREE.Vector2(0, height * 0.34), // table center
  ];
  const geo = new THREE.LatheGeometry(profile, 8);
  const nonIndexed = geo.toNonIndexed();
  nonIndexed.computeVertexNormals();
  geo.dispose();
  return nonIndexed;
}

function createBrushedGoldNormalAndRoughness(): {
  roughnessMap: THREE.CanvasTexture;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgb(42,42,42)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y++) {
      const shade = 26 + ((y * 37) % 34);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, canvas.width, 1);
    }
  }
  const roughnessMap = new THREE.CanvasTexture(canvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 1);
  return { roughnessMap };
}

function buildRingAssembly(
  goldMat: THREE.MeshPhysicalMaterial,
  goldBrushedMat: THREE.MeshPhysicalMaterial,
  diamondMat: THREE.MeshPhysicalMaterial,
  accentDiamondMat: THREE.MeshPhysicalMaterial,
  haloMat: THREE.MeshStandardMaterial,
  disposables: { geometries: THREE.BufferGeometry[] },
): THREE.Group {
  const group = new THREE.Group();

  // 1. Primary sculpted comfort-fit band via TorusGeometry with slightly flattened oval look
  const mainBandGeo = new THREE.TorusGeometry(1.12, 0.145, 36, 96);
  mainBandGeo.scale(1.0, 1.0, 1.55);
  disposables.geometries.push(mainBandGeo);
  const mainBand = new THREE.Mesh(mainBandGeo, goldMat);
  mainBand.castShadow = true;
  mainBand.receiveShadow = true;
  group.add(mainBand);

  // 2. Inner brushed-gold comfort sleeve (contrast in roughness & metallic sheen)
  const innerSleeveGeo = new THREE.TorusGeometry(1.02, 0.055, 24, 96);
  innerSleeveGeo.scale(1.0, 1.0, 2.7);
  disposables.geometries.push(innerSleeveGeo);
  const innerSleeve = new THREE.Mesh(innerSleeveGeo, goldBrushedMat);
  group.add(innerSleeve);

  // 3. Twin edge milgrain trim rings flanking the band
  const edgeTrimGeo = new THREE.TorusGeometry(1.145, 0.022, 16, 96);
  disposables.geometries.push(edgeTrimGeo);
  for (const side of [-1, 1]) {
    const trim = new THREE.Mesh(edgeTrimGeo, goldMat);
    trim.position.z = side * 0.21;
    group.add(trim);
  }

  // 4. Lower gallery basket collar seated at the top of the band
  const settingGroup = new THREE.Group();
  settingGroup.position.set(0, 1.24, 0);
  group.add(settingGroup);

  const collarGeo = new THREE.CylinderGeometry(0.28, 0.21, 0.26, 24);
  disposables.geometries.push(collarGeo);
  const collar = new THREE.Mesh(collarGeo, goldMat);
  collar.position.y = 0.04;
  settingGroup.add(collar);

  // 5. Upper gallery bezel ring cradling the pavilion
  const galleryRingGeo = new THREE.TorusGeometry(0.39, 0.032, 16, 48);
  galleryRingGeo.rotateX(Math.PI / 2);
  disposables.geometries.push(galleryRingGeo);
  const galleryRing = new THREE.Mesh(galleryRingGeo, goldBrushedMat);
  galleryRing.position.y = 0.24;
  settingGroup.add(galleryRing);

  // 6. Sculpted crown base shoulders connecting band into gallery
  for (const side of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.56, -0.26, 0),
      new THREE.Vector3(side * 0.42, 0.06, 0),
      new THREE.Vector3(side * 0.28, 0.22, 0),
    ]);
    const archGeo = new THREE.TubeGeometry(curve, 20, 0.048, 12, false);
    disposables.geometries.push(archGeo);
    const arch = new THREE.Mesh(archGeo, goldMat);
    settingGroup.add(arch);
  }

  // 7. Six tapered curved claw prongs gripping the diamond girdle
  const tipGeo = new THREE.SphereGeometry(0.04, 12, 12);
  disposables.geometries.push(tipGeo);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const prongCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cos * 0.21, -0.02, sin * 0.21),
      new THREE.Vector3(cos * 0.38, 0.22, sin * 0.38),
      new THREE.Vector3(cos * 0.49, 0.46, sin * 0.49),
      new THREE.Vector3(cos * 0.42, 0.58, sin * 0.42),
    ]);
    const prongGeo = new THREE.TubeGeometry(prongCurve, 18, 0.036, 10, false);
    disposables.geometries.push(prongGeo);
    const prong = new THREE.Mesh(prongGeo, goldMat);
    settingGroup.add(prong);

    const tip = new THREE.Mesh(tipGeo, goldMat);
    tip.position.set(cos * 0.42, 0.58, sin * 0.42);
    settingGroup.add(tip);
  }

  // 8. Hero center brilliant-cut faceted diamond
  const diamondGeo = createBrilliantDiamondGeometry(0.49, 0.66);
  disposables.geometries.push(diamondGeo);
  const heroDiamond = new THREE.Mesh(diamondGeo, diamondMat);
  heroDiamond.position.y = 0.42;
  heroDiamond.renderOrder = 2;
  settingGroup.add(heroDiamond);

  // Subtle bright inner core crystal for crisp fire/sparkle on both GPU and software WebGL
  const coreGeo = new THREE.OctahedronGeometry(0.18, 0);
  disposables.geometries.push(coreGeo);
  const coreMesh = new THREE.Mesh(
    coreGeo,
    new THREE.MeshBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0.42,
    }),
  );
  coreMesh.position.y = 0.41;
  coreMesh.renderOrder = 1;
  settingGroup.add(coreMesh);

  // 9. Pavé accent melee diamonds along both shoulders (InstancedMesh)
  const meleeGeo = createBrilliantDiamondGeometry(0.068, 0.09);
  disposables.geometries.push(meleeGeo);
  const meleeAngles = [
    0.42, 0.58, 0.74, 0.9, 1.06,
    -0.42, -0.58, -0.74, -0.9, -1.06,
  ];
  const meleeMesh = new THREE.InstancedMesh(
    meleeGeo,
    accentDiamondMat,
    meleeAngles.length,
  );
  const dummy = new THREE.Object3D();
  meleeAngles.forEach((theta, idx) => {
    const r = 1.24;
    const x = Math.sin(theta) * r;
    const y = Math.cos(theta) * r;
    dummy.position.set(x, y, 0);
    dummy.rotation.set(0, 0, -theta);
    const scale = 1 - Math.abs(theta) * 0.16;
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    meleeMesh.setMatrixAt(idx, dummy.matrix);
  });
  meleeMesh.instanceMatrix.needsUpdate = true;
  meleeMesh.computeBoundingSphere();
  group.add(meleeMesh);

  // 10. Delicate floating outer halo filament rings
  const halo1Geo = new THREE.TorusGeometry(2.02, 0.008, 8, 128);
  disposables.geometries.push(halo1Geo);
  const halo1 = new THREE.Mesh(halo1Geo, haloMat);
  halo1.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0);
  group.add(halo1);

  const halo2Geo = new THREE.TorusGeometry(2.34, 0.005, 8, 128);
  disposables.geometries.push(halo2Geo);
  const halo2 = new THREE.Mesh(halo2Geo, haloMat);
  halo2.rotation.set(-Math.PI * 0.28, Math.PI * 0.34, Math.PI * 0.1);
  group.add(halo2);

  // Center ring vertically for visual balance
  group.position.y = -0.18;

  return group;
}

export function HeroRingScene({ className = '' }: HeroRingSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#09090B');
    scene.fog = new THREE.FogExp2('#09090B', 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Mandatory studio environment reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced studio warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdfe8ff, 0x2a1f0a, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1cc, 2.8);
    keyLight.position.set(4.5, 5.5, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -3.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf3e5ab, 2.1);
    rimLight.position.set(-4.2, 3.0, -4.5);
    scene.add(rimLight);

    const warmUnderLight = new THREE.PointLight(0xd4af37, 2.4, 14, 2);
    warmUnderLight.position.set(0.8, -2.5, 2.6);
    scene.add(warmUnderLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxLeft = new THREE.RectAreaLight(0xfff6dc, 4.2, 3.4, 1.4);
      softboxLeft.position.set(-3.8, 2.2, 3.6);
      softboxLeft.lookAt(0, 0.4, 0);
      scene.add(softboxLeft);

      const softboxRight = new THREE.RectAreaLight(0xdce7ff, 2.2, 2.8, 2.0);
      softboxRight.position.set(3.8, 1.6, 2.8);
      softboxRight.lookAt(0, 0.4, 0);
      scene.add(softboxRight);
    }

    const { roughnessMap } = createBrushedGoldNormalAndRoughness();
    roughnessMap.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D4AF37'),
      metalness: 0.98,
      roughness: 0.14,
      clearcoat: 0.55,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.45,
    });

    const goldBrushedMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C8A234'),
      metalness: 0.94,
      roughness: 0.36,
      roughnessMap,
      envMapIntensity: 1.15,
    });

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.06,
      roughness: 0.02,
      transmission: isSoftwareGl ? 0 : 0.94,
      transparent: true,
      opacity: isSoftwareGl ? 0.72 : 1,
      ior: 2.417,
      thickness: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.2,
      flatShading: true,
      depthWrite: !isSoftwareGl,
    });

    const accentDiamondMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5F9FF'),
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1.0,
      envMapIntensity: 2.0,
      flatShading: true,
    });

    const haloMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D4AF37'),
      metalness: 0.95,
      roughness: 0.2,
      emissive: new THREE.Color('#5C4612'),
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.45,
    });

    const disposables: { geometries: THREE.BufferGeometry[] } = {
      geometries: [],
    };

    const ringPivot = new THREE.Group();
    const ringAssembly = buildRingAssembly(
      goldMat,
      goldBrushedMat,
      diamondMat,
      accentDiamondMat,
      haloMat,
      disposables,
    );
    ringPivot.add(ringAssembly);
    // Initial refined three-quarter showcase tilt
    ringPivot.rotation.set(0.28, -0.45, 0.14);
    scene.add(ringPivot);

    // Floating golden stardust particles
    const particleCount = 190;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.9 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.cos(phi) * 0.85;
      particlePositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.9;
      particleSeeds[i] = Math.random() * Math.PI * 2;
    }

    const stardustGeo = new THREE.BufferGeometry();
    stardustGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3),
    );
    disposables.geometries.push(stardustGeo);

    const particleTex = createSoftParticleTexture();
    const stardustMat = new THREE.PointsMaterial({
      color: new THREE.Color('#F3E5AB'),
      size: 0.085,
      map: particleTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const stardust = new THREE.Points(stardustGeo, stardustMat);
    scene.add(stardust);

    // Twinkling micro gold diamond flakes via InstancedMesh
    const flakeCount = 26;
    const flakeGeo = new THREE.OctahedronGeometry(0.032, 0);
    disposables.geometries.push(flakeGeo);
    const flakeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F3E5AB'),
      metalness: 0.98,
      roughness: 0.12,
      emissive: new THREE.Color('#D4AF37'),
      emissiveIntensity: 0.45,
    });
    const flakes = new THREE.InstancedMesh(flakeGeo, flakeMat, flakeCount);
    const flakeData: Array<{ radius: number; angle: number; y: number; speed: number; scale: number }> = [];
    const _dummy = new THREE.Object3D();
    for (let i = 0; i < flakeCount; i++) {
      const radius = 1.9 + Math.random() * 1.65;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.8;
      const speed = 0.18 + Math.random() * 0.25;
      const scale = 0.65 + Math.random() * 0.95;
      flakeData.push({ radius, angle, y, speed, scale });
      _dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      flakes.setMatrixAt(i, _dummy.matrix);
    }
    flakes.instanceMatrix.needsUpdate = true;
    flakes.frustumCulled = false;
    scene.add(flakes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle pointer drag + gentle parallax interaction
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let dragRotY = -0.45;
    let dragRotX = 0.28;
    let velY = 0;
    let velX = 0;
    let hoverX = 0;
    let hoverY = 0;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      hoverY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      velY = dx * 0.0065;
      velX = dy * 0.005;
      dragRotY += velY;
      dragRotX = THREE.MathUtils.clamp(dragRotX + velX, -0.7, 0.95);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      // Pull camera slightly back on narrow mobile viewports so the ring never clips
      camera.position.z = w < 640 ? 7.2 : 6.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);
    onResize();

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      if (!isDragging) {
        dragRotY += velY;
        dragRotX = THREE.MathUtils.clamp(dragRotX + velX, -0.7, 0.95);
        velY *= Math.exp(-3.8 * delta);
        velX *= Math.exp(-3.8 * delta);
        if (!prefersReducedMotion) {
          dragRotY += delta * 0.36;
        }
      }

      const targetRotX = dragRotX + hoverY * 0.14;
      const targetRotY = dragRotY + hoverX * 0.2;

      ringPivot.rotation.x = THREE.MathUtils.damp(
        ringPivot.rotation.x,
        targetRotX,
        6,
        delta,
      );
      ringPivot.rotation.y = THREE.MathUtils.damp(
        ringPivot.rotation.y,
        targetRotY,
        6,
        delta,
      );

      if (!prefersReducedMotion) {
        ringPivot.position.y = Math.sin(elapsed * 1.15) * 0.09;
        stardust.rotation.y = elapsed * 0.06;
        stardust.rotation.x = Math.sin(elapsed * 0.3) * 0.06;

        for (let i = 0; i < flakeCount; i++) {
          const d = flakeData[i];
          const a = d.angle + elapsed * d.speed;
          _dummy.position.set(
            Math.cos(a) * d.radius,
            d.y + Math.sin(elapsed * 0.9 + i) * 0.14,
            Math.sin(a) * d.radius,
          );
          _dummy.rotation.set(elapsed * 0.8 + i, elapsed * 0.6 + i, 0);
          _dummy.scale.setScalar(
            d.scale * (0.72 + Math.sin(elapsed * 2.2 + i * 1.7) * 0.28),
          );
          _dummy.updateMatrix();
          flakes.setMatrixAt(i, _dummy.matrix);
        }
        flakes.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);

      disposables.geometries.forEach((g) => g.dispose());
      goldMat.dispose();
      goldBrushedMat.dispose();
      diamondMat.dispose();
      accentDiamondMat.dispose();
      haloMat.dispose();
      stardustMat.dispose();
      flakeMat.dispose();
      particleTex.dispose();
      roughnessMap.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="عرض ثلاثي الأبعاد لخاتم ذهبي مرصّع بالألماس"
    />
  );
}
