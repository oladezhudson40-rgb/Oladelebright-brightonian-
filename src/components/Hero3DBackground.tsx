import {useEffect, useRef} from 'react';
import * as THREE from 'three';

function detectSoftwareWebGL(): {supported: boolean; isSoftware: boolean} {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return {supported: false, isSoftware: true};
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return {supported: true, isSoftware};
  } catch {
    return {supported: false, isSoftware: true};
  }
}

function createGlowParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(255, 215, 130, 0.78)');
    gradient.addColorStop(0.62, 'rgba(245, 166, 35, 0.24)');
    gradient.addColorStop(1, 'rgba(245, 166, 35, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createStreakTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 32;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const hGrad = ctx.createLinearGradient(0, 0, width, 0);
    hGrad.addColorStop(0, 'rgba(245, 166, 35, 0)');
    hGrad.addColorStop(0.25, 'rgba(245, 166, 35, 0.42)');
    hGrad.addColorStop(0.5, 'rgba(255, 214, 135, 0.85)');
    hGrad.addColorStop(0.75, 'rgba(255, 122, 26, 0.35)');
    hGrad.addColorStop(1, 'rgba(255, 122, 26, 0)');
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, width, height);

    // Soft vertical feather mask
    ctx.globalCompositeOperation = 'destination-in';
    const vGrad = ctx.createLinearGradient(0, 0, 0, height);
    vGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vGrad.addColorStop(0.5, 'rgba(0, 0, 0, 1)');
    vGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, width, height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function Hero3DBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const {supported, isSoftware} = detectSoftwareWebGL();
    if (!supported) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 65 : 165;
    const streakCount = isMobile ? 6 : 16;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 40);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftware,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const parallaxGroup = new THREE.Group();
    scene.add(parallaxGroup);

    // 1. Floating gold & orange glowing particles
    const particleTexture = createGlowParticleTexture();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleVelocities = new Float32Array(particleCount * 2);

    const palette = [
      new THREE.Color('#F5A623'),
      new THREE.Color('#FFB845'),
      new THREE.Color('#FF7A1A'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const i2 = i * 2;
      particlePositions[i3] = (Math.random() - 0.5) * 18;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i3 + 2] = (Math.random() - 0.5) * 8 - 1;

      const c = palette[i % palette.length];
      particleColors[i3] = c.r;
      particleColors[i3 + 1] = c.g;
      particleColors[i3 + 2] = c.b;

      particleVelocities[i2] = (Math.random() - 0.5) * 0.12;
      particleVelocities[i2 + 1] = 0.08 + Math.random() * 0.16;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    particleGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.28,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    parallaxGroup.add(particleSystem);

    // 2. Soft drifting gold/orange light streaks
    const streakTexture = createStreakTexture();
    const streakGeometry = new THREE.PlaneGeometry(1, 0.06);
    const streakMaterials: THREE.MeshBasicMaterial[] = [];
    const streaks: Array<{
      mesh: THREE.Mesh;
      speed: number;
      baseY: number;
      phase: number;
    }> = [];

    for (let i = 0; i < streakCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: streakTexture,
        transparent: true,
        opacity: 0.14 + Math.random() * 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      streakMaterials.push(mat);

      const mesh = new THREE.Mesh(streakGeometry, mat);
      const lengthScale = 2.6 + Math.random() * 4.2;
      mesh.scale.set(lengthScale, 0.9 + Math.random() * 0.9, 1);
      const y = (Math.random() - 0.5) * 8.5;
      mesh.position.set(
        (Math.random() - 0.5) * 18,
        y,
        (Math.random() - 0.5) * 5 - 1.5
      );
      mesh.rotation.z = -0.32 + (Math.random() - 0.5) * 0.18;

      parallaxGroup.add(mesh);
      streaks.push({
        mesh,
        speed: 0.22 + Math.random() * 0.35,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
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
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Drift particles smoothly upward and sideways
      const posAttr = particleGeometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const i2 = i * 2;
        posArr[i3] += particleVelocities[i2] * delta;
        posArr[i3 + 1] += particleVelocities[i2 + 1] * delta;

        if (posArr[i3 + 1] > 5.2) {
          posArr[i3 + 1] = -5.2;
          posArr[i3] = (Math.random() - 0.5) * 18;
        }
        if (posArr[i3] > 9.5) posArr[i3] = -9.5;
        if (posArr[i3] < -9.5) posArr[i3] = 9.5;
      }
      posAttr.needsUpdate = true;

      // Drift soft light streaks diagonally
      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        s.mesh.position.x += s.speed * delta;
        s.mesh.position.y = s.baseY + Math.sin(elapsed * 0.4 + s.phase) * 0.25;
        if (s.mesh.position.x > 11) {
          s.mesh.position.x = -11;
        }
      }

      // Subtle mouse parallax
      parallaxGroup.position.x = THREE.MathUtils.damp(
        parallaxGroup.position.x,
        -pointerX * 0.65,
        3.2,
        delta
      );
      parallaxGroup.position.y = THREE.MathUtils.damp(
        parallaxGroup.position.y,
        pointerY * 0.4,
        3.2,
        delta
      );

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftware) afterDraw(tick);
        else frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();

      streakGeometry.dispose();
      streakMaterials.forEach((m) => m.dispose());
      streakTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    />
  );
}
