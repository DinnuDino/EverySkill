import { useEffect, useRef } from "react";
import * as THREE from "three";

// ─────────────────────────────────────────────────────────────────────────────
// Global Three.js site background.
// A fixed full-viewport WebGL canvas behind all content:
//  • 708-particle field (tied to the catalog) with emerald/cyan/indigo/white
//    vertex colors, additive blending, slow rotation + pointer parallax
//  • nebula glow sprites (canvas radial-gradient textures) drifting slowly
//  • faint grid plane for spatial structure
//  • perspective camera with eased mouse parallax
// Respects prefers-reduced-motion (static frame, no loop, no parallax).
// Pauses when the tab is hidden. DPR capped at 2.
// ─────────────────────────────────────────────────────────────────────────────

const PARTICLE_COUNT = 708;

const NEBULA_COLORS = [0x10b981, 0x38bdf8, 0x6366f1, 0x10b981, 0x38bdf8, 0x6366f1];

function makeGlowTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.32)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

export function ThreeSiteBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090b);

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    camera.position.set(0, 0, 22);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x09090b, 1);

    // ── Lights (for any lit meshes; sprites/points are unlit) ──
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    // ── Particle field: 708 dots in a wide volume ──
    const palette = [new THREE.Color(0x10b981), new THREE.Color(0x38bdf8), new THREE.Color(0x6366f1), new THREE.Color(0xf4f4f5)];
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const W = 56, H = 34, D = 26;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * W;
      pos[i * 3 + 1] = (Math.random() - 0.5) * H;
      pos[i * 3 + 2] = (Math.random() - 0.5) * D - 6;
      // Weight: mostly dim white, sprinkle of accent colors
      const pick = Math.random();
      const c = pick < 0.62 ? palette[3] : palette[Math.floor(Math.random() * 3)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 0.14,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    scene.add(points);

    // ── Nebula glow sprites ──
    const glowTex = makeGlowTexture();
    const nebulas: THREE.Sprite[] = [];
    const nebulaData: Array<{ sprite: THREE.Sprite; baseX: number; baseY: number; baseZ: number; speed: number; phase: number; scale: number }> = [];
    for (let i = 0; i < NEBULA_COLORS.length; i++) {
      const mat = new THREE.SpriteMaterial({
        map: glowTex,
        color: NEBULA_COLORS[i],
        transparent: true,
        opacity: 0.055 + Math.random() * 0.04,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const scale = 26 + Math.random() * 22;
      sprite.scale.set(scale, scale, 1);
      const baseX = (Math.random() - 0.5) * 60;
      const baseY = (Math.random() - 0.5) * 36;
      const baseZ = -10 - Math.random() * 14;
      sprite.position.set(baseX, baseY, baseZ);
      scene.add(sprite);
      nebulas.push(sprite);
      nebulaData.push({ sprite, baseX, baseY, baseZ, speed: 0.00012 + Math.random() * 0.00018, phase: Math.random() * Math.PI * 2, scale });
    }

    // ── Faint grid ──
    const grid = new THREE.GridHelper(80, 40, 0x10b981, 0x1c2530);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.08;
    grid.position.y = -9;
    scene.add(grid);

    // ── Resize ──
    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    // ── Pointer parallax ──
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      if (reduced) return;
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // ── Animation loop (paused when hidden / reduced motion) ──
    let frame = 0;
    let visible = true;
    const tick = (time: number) => {
      // particles slow rotation
      points.rotation.y += 0.00035;
      points.rotation.x += 0.00012;

      // nebula drift
      nebulaData.forEach((d) => {
        d.sprite.position.x = d.baseX + Math.sin(time * d.speed + d.phase) * 6;
        d.sprite.position.y = d.baseY + Math.cos(time * d.speed * 0.8 + d.phase) * 4;
        const s = d.scale * (1 + Math.sin(time * d.speed * 1.7 + d.phase) * 0.08);
        d.sprite.scale.set(s, s, 1);
      });

      // grid subtle counter-rotation
      grid.rotation.y += 0.00006;

      // camera parallax (eased)
      target.x += (pointer.x - target.x) * 0.03;
      target.y += (pointer.y - target.y) * 0.03;
      camera.position.x = target.x * 2.2;
      camera.position.y = -target.y * 1.6;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const loop = (time: number) => {
      if (!visible) return;
      tick(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced) {
        tick(0); // single static frame
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) start();
      else cancelAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMotionChange = () => {
      reduced = mq.matches;
      start();
    };
    mq.addEventListener("change", onMotionChange);

    start();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      mq.removeEventListener("change", onMotionChange);
      renderer.dispose();
      geo.dispose();
      glowTex.dispose();
      nebulas.forEach((s) => s.material.dispose());
    };
  }, []);

  return <canvas ref={canvasRef} className="site-three-bg" aria-hidden="true" />;
}
