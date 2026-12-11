import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface CreatorStage3DProps {
  isDark: boolean;
  pageBgHex: string;
  accentHex: string;
  videoSrc?: string | null;
  fallbackImageSrc: string;
  activePage: string;
}

const _tempMatrix = new THREE.Matrix4();
const _tempPosition = new THREE.Vector3();
const _tempQuaternion = new THREE.Quaternion();
const _tempEuler = new THREE.Euler();
const _tempScale = new THREE.Vector3();
const _targetPageBg = new THREE.Color('#09090B');
const _targetAccent = new THREE.Color('#F59E0B');
const _targetEmissive = new THREE.Color('#78350F');

export function CreatorStage3D({
  isDark,
  pageBgHex,
  accentHex,
  videoSrc,
  fallbackImageSrc,
  activePage,
}: CreatorStage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const pageBgHexRef = useRef(pageBgHex);
  const accentHexRef = useRef(accentHex);
  const activePageRef = useRef(activePage);
  const videoSrcRef = useRef(videoSrc);

  isDarkRef.current = isDark;
  pageBgHexRef.current = pageBgHex;
  accentHexRef.current = accentHex;
  activePageRef.current = activePage;
  videoSrcRef.current = videoSrc;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialBg = new THREE.Color(pageBgHexRef.current);
    scene.background = initialBg.clone();
    scene.fog = new THREE.FogExp2(initialBg.getHex(), 0.048);

    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      80
    );
    camera.position.set(0, 0.15, 9.2);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Studio 3-point lighting with warm key & cool sky/ground fill
    const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x18181b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 6, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 25;
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.85);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    // Composite multi-part 3D Creator Media Screen Assembly (6 distinct structural parts)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const chassisMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x16161b,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    });

    const accentMetalMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      metalness: 0.92,
      roughness: 0.16,
      emissive: 0x78350f,
      emissiveIntensity: 0.22,
    });

    const spineMaterial = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.7,
      roughness: 0.48,
    });

    const glassHaloMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24,
      metalness: 0.15,
      roughness: 0.12,
      transparent: true,
      opacity: isSoftwareGl ? 0.28 : 0.42,
      transmission: isSoftwareGl ? 0 : 0.55,
      ior: 1.5,
      depthWrite: false,
    });

    // 1. Primary 9:16 portrait screen chassis (Creator Media monolith)
    const chassisGeo = new THREE.BoxGeometry(3.35, 5.65, 0.22);
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMaterial);
    chassisMesh.castShadow = !isSoftwareGl;
    chassisMesh.receiveShadow = !isSoftwareGl;
    stageGroup.add(chassisMesh);

    // 2. Top & bottom amber studio rails
    const railGeo = new THREE.BoxGeometry(3.48, 0.09, 0.28);
    const topRail = new THREE.Mesh(railGeo, accentMetalMaterial);
    topRail.position.set(0, 2.86, 0);
    stageGroup.add(topRail);

    const bottomRail = new THREE.Mesh(railGeo, accentMetalMaterial);
    bottomRail.position.set(0, -2.86, 0);
    stageGroup.add(bottomRail);

    // 3. Rear architectural spine rib
    const spineGeo = new THREE.BoxGeometry(0.42, 6.25, 0.36);
    const spineMesh = new THREE.Mesh(spineGeo, spineMaterial);
    spineMesh.position.set(0, 0, -0.2);
    stageGroup.add(spineMesh);

    // 4. Orbital studio rings framing the Creator Media screen
    const outerRingGeo = new THREE.TorusGeometry(3.75, 0.032, 16, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, accentMetalMaterial);
    outerRing.rotation.set(Math.PI * 0.36, Math.PI * 0.18, 0);
    stageGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.95, 0.045, 16, 84);
    const innerRing = new THREE.Mesh(innerRingGeo, glassHaloMaterial);
    innerRing.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, 0);
    stageGroup.add(innerRing);

    // 5. Recessed Creator Media Screen Plane (front & subtle rear mirror)
    const screenGeo = new THREE.PlaneGeometry(3.02, 5.34);
    const screenMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.38,
      metalness: 0.08,
      emissive: 0x18181b,
      emissiveIntensity: 0.25,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
    screenMesh.position.set(0, 0, 0.122);
    stageGroup.add(screenMesh);

    // Subtle secondary ambient backdrop glow card offset in depth
    const glowPanelGeo = new THREE.PlaneGeometry(3.02, 5.34);
    const glowPanelMaterial = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.08,
    });
    const glowPanel = new THREE.Mesh(glowPanelGeo, glowPanelMaterial);
    glowPanel.position.set(0, 0, -0.125);
    glowPanel.rotation.y = Math.PI;
    stageGroup.add(glowPanel);

    // 6. Instanced depth motes (>20 repeated elements)
    const moteCount = 68;
    const moteGeo = new THREE.OctahedronGeometry(0.065, 0);
    const moteMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.75,
      roughness: 0.22,
      emissive: 0x92400e,
      emissiveIntensity: 0.35,
    });
    const moteInstanced = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    moteInstanced.frustumCulled = false;

    const moteSeeds = Array.from({ length: moteCount }, (_, i) => {
      const angle = (i / moteCount) * Math.PI * 2;
      const radius = 4.2 + (i % 7) * 0.75;
      return {
        angle,
        radius,
        yBase: ((i % 13) - 6) * 0.85,
        zOffset: ((i % 5) - 2) * 1.15,
        scale: 0.65 + (i % 4) * 0.28,
        speed: 0.18 + (i % 6) * 0.05,
      };
    });

    moteSeeds.forEach((seed, idx) => {
      _tempPosition.set(
        Math.cos(seed.angle) * seed.radius,
        seed.yBase,
        seed.zOffset - 1.5
      );
      _tempEuler.set(seed.angle, seed.angle * 0.5, 0);
      _tempQuaternion.setFromEuler(_tempEuler);
      _tempScale.setScalar(seed.scale);
      _tempMatrix.compose(_tempPosition, _tempQuaternion, _tempScale);
      moteInstanced.setMatrixAt(idx, _tempMatrix);
    });
    moteInstanced.instanceMatrix.needsUpdate = true;
    moteInstanced.computeBoundingSphere();
    scene.add(moteInstanced);

    // Texture setup: load creator image immediately, upgrade to VideoTexture if videoSrc loads
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const textureLoader = new THREE.TextureLoader();
    let imageTexture: THREE.Texture | null = null;
    let videoTexture: THREE.VideoTexture | null = null;
    let videoElement: HTMLVideoElement | null = null;

    textureLoader.load(
      fallbackImageSrc,
      (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = maxAnisotropy;
        imageTexture = loaded;
        if (!videoTexture) {
          screenMaterial.map = loaded;
          screenMaterial.emissiveMap = loaded;
          screenMaterial.emissive.setHex(0xffffff);
          screenMaterial.emissiveIntensity = 0.35;
          screenMaterial.needsUpdate = true;
        }
      },
      undefined,
      () => {
        // Fallback color stays clean if image fails
      }
    );

    const activeVideoPath = videoSrcRef.current;
    if (activeVideoPath) {
      const vid = document.createElement('video');
      vid.src = activeVideoPath;
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      vid.crossOrigin = 'anonymous';
      vid.preload = 'auto';

      const handleCanPlay = () => {
        const vt = new THREE.VideoTexture(vid);
        vt.colorSpace = THREE.SRGBColorSpace;
        vt.anisotropy = maxAnisotropy;
        videoTexture = vt;
        screenMaterial.map = vt;
        screenMaterial.emissiveMap = vt;
        screenMaterial.emissive.setHex(0xffffff);
        screenMaterial.emissiveIntensity = 0.42;
        screenMaterial.needsUpdate = true;
        vid.play().catch(() => {
          // Autoplay guard fallback
        });
      };

      vid.addEventListener('canplay', handleCanPlay, { once: true });
      videoElement = vid;
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Scroll & Pointer state stored outside React
    const state = {
      scrollProgress: 0,
      targetScrollProgress: 0,
      scrollVelocity: 0,
      lastScrollY: window.scrollY || 0,
      pointerX: 0,
      pointerY: 0,
      smoothPointerX: 0,
      smoothPointerY: 0,
      smoothPosX: 2.3,
      smoothPosY: 0,
      smoothPosZ: -0.4,
      smoothRotX: 0.08,
      smoothRotY: -0.32,
      smoothRotZ: -0.04,
      contextLost: false,
    };

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const currentY = window.scrollY || 0;
      const deltaY = currentY - state.lastScrollY;
      state.lastScrollY = currentY;
      state.targetScrollProgress = THREE.MathUtils.clamp(
        currentY / maxScroll,
        0,
        1
      );
      state.scrollVelocity = THREE.MathUtils.clamp(
        state.scrollVelocity + deltaY * 0.0022,
        -0.45,
        0.45
      );
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      state.pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      state.pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      state.contextLost = true;
    };

    const handleContextRestored = () => {
      state.contextLost = false;
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored
    );

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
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

      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      // Smooth full-page & accent color transitions
      const colorFactor = 1 - Math.exp(-6 * delta);
      _targetPageBg.set(pageBgHexRef.current);
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_targetPageBg, colorFactor);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(
          scene.background instanceof THREE.Color
            ? scene.background
            : _targetPageBg
        );
        scene.fog.density = isDarkRef.current ? 0.048 : 0.032;
      }
      hemiLight.groundColor.lerp(_targetPageBg, colorFactor);

      _targetAccent.set(accentHexRef.current);
      _targetEmissive.copy(_targetAccent).multiplyScalar(0.35);
      accentMetalMaterial.color.lerp(_targetAccent, colorFactor);
      accentMetalMaterial.emissive.lerp(_targetEmissive, colorFactor);
      glassHaloMaterial.color.lerp(_targetAccent, colorFactor);
      rimLight.color.lerp(_targetAccent, colorFactor);
      glowPanelMaterial.color.lerp(_targetAccent, colorFactor);
      moteMat.color.lerp(_targetAccent, colorFactor);
      moteMat.emissive.lerp(_targetEmissive, colorFactor);

      // Smooth scroll & pointer damping
      const lambda = prefersReducedMotion ? 10 : 5.5;
      state.scrollProgress = THREE.MathUtils.damp(
        state.scrollProgress,
        state.targetScrollProgress,
        lambda,
        delta
      );
      state.scrollVelocity = THREE.MathUtils.damp(
        state.scrollVelocity,
        0,
        4.5,
        delta
      );
      state.smoothPointerX = THREE.MathUtils.damp(
        state.smoothPointerX,
        state.pointerX,
        4,
        delta
      );
      state.smoothPointerY = THREE.MathUtils.damp(
        state.smoothPointerY,
        state.pointerY,
        4,
        delta
      );

      // Compute 3D scroll-follow choreography:
      // Moves dynamically across the viewport as user scrolls so it sits cleanly behind Creator Media
      const sp = state.scrollProgress;
      const isMediaRoute =
        activePageRef.current === 'media-kit' ||
        activePageRef.current === 'channels';
      const isWide = window.innerWidth >= 1024;

      const targetX = isWide
        ? isMediaRoute
          ? Math.sin(sp * Math.PI * 1.4) * 1.9 + 1.2
          : Math.cos(sp * Math.PI * 1.6) * 2.55
        : Math.sin(sp * Math.PI) * 0.7;

      const targetY =
        (0.5 - sp) * 1.45 +
        (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.14);

      const targetZ =
        -0.55 + Math.sin(sp * Math.PI) * 1.35 - Math.abs(state.scrollVelocity) * 1.2;

      const targetRotY =
        -0.38 +
        sp * Math.PI * 1.15 +
        state.smoothPointerX * 0.18 +
        state.scrollVelocity * 0.35;

      const targetRotX =
        0.08 +
        Math.sin(sp * Math.PI * 2) * 0.16 -
        state.smoothPointerY * 0.14 +
        state.scrollVelocity * 0.55;

      const targetRotZ = -0.06 + Math.sin(sp * Math.PI) * 0.14;

      state.smoothPosX = THREE.MathUtils.damp(state.smoothPosX, targetX, 5, delta);
      state.smoothPosY = THREE.MathUtils.damp(state.smoothPosY, targetY, 5, delta);
      state.smoothPosZ = THREE.MathUtils.damp(state.smoothPosZ, targetZ, 5, delta);
      state.smoothRotX = THREE.MathUtils.damp(state.smoothRotX, targetRotX, 5, delta);
      state.smoothRotY = THREE.MathUtils.damp(state.smoothRotY, targetRotY, 5, delta);
      state.smoothRotZ = THREE.MathUtils.damp(state.smoothRotZ, targetRotZ, 5, delta);

      stageGroup.position.set(
        state.smoothPosX,
        state.smoothPosY,
        state.smoothPosZ
      );
      stageGroup.rotation.set(
        state.smoothRotX,
        state.smoothRotY,
        state.smoothRotZ
      );

      // Orbital rings follow scroll with complementary counter-rotation
      if (!prefersReducedMotion) {
        outerRing.rotation.z = elapsed * 0.16 + sp * 2.2;
        innerRing.rotation.z = -elapsed * 0.22 - sp * 1.8;

        for (let i = 0; i < moteCount; i++) {
          const seed = moteSeeds[i];
          const theta = seed.angle + elapsed * seed.speed * 0.25 + sp * 1.4;
          _tempPosition.set(
            Math.cos(theta) * seed.radius,
            seed.yBase + (0.5 - sp) * 2.4 + Math.sin(elapsed + i) * 0.15,
            Math.sin(theta) * 1.8 + seed.zOffset - 1.6
          );
          _tempEuler.set(theta, elapsed * 0.3 + i, 0);
          _tempQuaternion.setFromEuler(_tempEuler);
          _tempScale.setScalar(seed.scale);
          _tempMatrix.compose(_tempPosition, _tempQuaternion, _tempScale);
          moteInstanced.setMatrixAt(i, _tempMatrix);
        }
        moteInstanced.instanceMatrix.needsUpdate = true;
      }

      // Subtle camera parallax tracking pointer and scroll
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        state.smoothPointerX * 0.38,
        3.5,
        delta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        0.15 - state.smoothPointerY * 0.26,
        3.5,
        delta
      );
      camera.lookAt(stageGroup.position.x * 0.2, stageGroup.position.y * 0.2, 0);

      if (!state.contextLost) {
        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored
      );

      if (videoElement) {
        videoElement.pause();
        videoElement.removeAttribute('src');
        videoElement.load();
      }
      if (videoTexture) videoTexture.dispose();
      if (imageTexture) imageTexture.dispose();
      envTarget.dispose();

      chassisGeo.dispose();
      railGeo.dispose();
      spineGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      screenGeo.dispose();
      glowPanelGeo.dispose();
      moteGeo.dispose();

      chassisMaterial.dispose();
      accentMetalMaterial.dispose();
      spineMaterial.dispose();
      glassHaloMaterial.dispose();
      screenMaterial.dispose();
      glowPanelMaterial.dispose();
      moteMat.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fallbackImageSrc]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <div ref={mountRef} className="w-full h-full" />
      {/* Contrast scrim blending the chosen full-page color cleanly over the 3D scene */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'linear-gradient(180deg, color-mix(in srgb, var(--page-bg) 52%, transparent) 0%, color-mix(in srgb, var(--page-bg) 42%, transparent) 50%, color-mix(in srgb, var(--page-bg) 76%, transparent) 100%)',
        }}
      />
    </div>
  );
}
