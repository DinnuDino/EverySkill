import { useRef, useEffect, useState, useCallback } from "react";
import * as THREE from "three";
import { stages } from "../data/content";
import type { Stage } from "../data/content";
import { SectionIntro } from "./SectionIntro";
import { StageIcon } from "./StageIcon";

// ─────────────────────────────────────────────────────────────────────────────
// Three.js-powered lifecycle bento.
// HTML cards stay in the CSS grid (fully accessible, responsive). One WebGL
// canvas sits behind them with an orthographic camera (1 world unit = 1 screen
// pixel) so each 3D plane aligns exactly behind its HTML card. Pointer over a
// card rotates its plane toward the cursor and lifts it; the HTML card gets a
// matching CSS 3D transform. Respects prefers-reduced-motion.
// ─────────────────────────────────────────────────────────────────────────────

const ICON_COLORS: Record<string, string> = {
  idea: "#38BDF8",
  building: "#10B981",
  debugging: "#6366F1",
  testing: "#38BDF8",
  security: "#10B981",
  frontend: "#6366F1",
  games: "#10B981",
  video: "#38BDF8",
  research: "#6366F1",
  reverse: "#10B981",
  agents: "#38BDF8",
  shipping: "#6366F1",
  learning: "#10B981",
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const h = () => setReduced(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return reduced;
}

function ThreeLayer({ reduced, hoveredId, pointerPos }: { reduced: boolean; hoveredId: string | null; pointerPos: { x: number; y: number } | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const scene = new THREE.Scene();

    // Orthographic camera: 1 world unit = 1 screen pixel
    const camera = new THREE.OrthographicCamera(0, 0, 0, 0, -100, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
    keyLight.position.set(-3, 4, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x10b981, 0.3);
    fillLight.position.set(3, -2, -6);
    scene.add(fillLight);

    // Card planes — scaled to match HTML card dimensions (1 unit = 1 px)
    const cardData = new Map<string, { mesh: THREE.Mesh; glow: THREE.PointLight; baseZ: number; cx: number; cy: number }>();

    const buildCards = () => {
      stages.forEach((stage, i) => {
        const el = document.querySelector(`[data-stage="${stage.id}"]`) as HTMLElement | null;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const croot = canvas.getBoundingClientRect();
        // Center coordinates relative to canvas center (orthographic origin is top-left, shift to center)
        const cx = rect.left + rect.width / 2 - croot.left - croot.width / 2;
        const cy = -(rect.top + rect.height / 2 - croot.top - croot.height / 2);

        const geometry = new THREE.PlaneGeometry(rect.width, rect.height);
        const frontMat = new THREE.MeshStandardMaterial({
          color: 0x0b0d10, roughness: 0.35, metalness: 0.1,
          transparent: true, opacity: 0.85, side: THREE.DoubleSide,
        });
        const edgeMat = new THREE.MeshStandardMaterial({
          color: ICON_COLORS[stage.id] || 0x10b981,
          emissive: ICON_COLORS[stage.id] || 0x10b981,
          emissiveIntensity: 0.15, roughness: 0.2, metalness: 0.3, side: THREE.BackSide,
        });
        const mesh = new THREE.Mesh(geometry, [frontMat, edgeMat, edgeMat, edgeMat, edgeMat, edgeMat]);
        mesh.name = stage.id;
        mesh.userData = { cx, cy, baseZ: i * -0.5 };
        mesh.position.set(cx, cy, i * -0.5);
        scene.add(mesh);

        const glow = new THREE.PointLight(ICON_COLORS[stage.id] || 0x10b981, 0, 400);
        glow.position.set(cx, cy, 3);
        scene.add(glow);

        cardData.set(stage.id, { mesh, glow, baseZ: i * -0.5, cx, cy });
      });
    };

    buildCards();

    const syncCamera = () => {
      camera.left = -canvas.clientWidth / 2;
      camera.right = canvas.clientWidth / 2;
      camera.top = canvas.clientHeight / 2;
      camera.bottom = -canvas.clientHeight / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      // Rebuild planes on resize since they're sized in pixels
      scene.children.forEach((c) => {
        if (c instanceof THREE.AmbientLight || c instanceof THREE.DirectionalLight) return;
        scene.remove(c);
      });
      cardData.clear();
      buildCards();
    };
    window.addEventListener("resize", syncCamera);

    // Animation loop
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);

      cardData.forEach((data, stageId) => {
        const isHovered = stageId === hoveredId;
        const m = data.mesh;
        const g = data.glow;

        const targetRX = isHovered && !reduced && pointerPos ? -pointerPos.y * 8 : 0;
        const targetRY = isHovered && !reduced && pointerPos ? pointerPos.x * 10 : 0;
        const targetRZ = isHovered && !reduced && pointerPos ? pointerPos.x * 3 : 0;
        const targetZ = isHovered ? 40 : data.baseZ;

        m.rotation.x += (targetRX - m.rotation.x) * 0.1;
        m.rotation.y += (targetRY - m.rotation.y) * 0.1;
        m.rotation.z += (targetRZ - m.rotation.z) * 0.1;
        m.position.z += (targetZ - m.position.z) * 0.1;

        const pulse = 0.4 + Math.sin(Date.now() * 0.002) * 0.15;
        g.intensity = isHovered ? pulse * 1.8 : pulse * 0.35;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", syncCamera);
      renderer.dispose();
    };
  }, [reduced, hoveredId, pointerPos]);

  return <canvas ref={canvasRef} className="three-layer-canvas" aria-hidden="true" />;
}

export function Lifecycle() {
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  const handlePointerEnter = useCallback((id: string) => {
    setHoveredId(id);
    setPointerPos(null);
  }, []);

  const handlePointerMove = useCallback((id: string, event: React.PointerEvent<HTMLElement>) => {
    setHoveredId(id);
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setPointerPos({ x, y });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setHoveredId(null);
    setPointerPos(null);
  }, []);

  return (
    <section id="lifecycle" className="section lifecycle">
      <div className="container">
        <SectionIntro
          title={
            <>
              The loop, in
              <br />
              thirteen stages.
            </>
          }
          intro="The catalog follows the work from the first vague request to the last release note. Each card is a shelf you can open."
          meta={
            <div className="section-meta" aria-label="Lifecycle totals">
              <span><b>13</b> stages</span>
              <span><b>708</b> skills</span>
              <span><b>12</b> engines</span>
            </div>
          }
        />

        <div className="stage-grid three-stage-grid">
          <ThreeLayer reduced={reduced} hoveredId={hoveredId} pointerPos={pointerPos} />
          {stages.map((stage, index) => {
            const isHovered = hoveredId === stage.id;
            const rx = pointerPos ? -pointerPos.y * 8 : 0;
            const ry = pointerPos ? pointerPos.x * 10 : 0;
            return (
              <article
                key={stage.id}
                className={`stage-card span-${stage.span} three-stage-card`}
                data-stage={stage.id}
                style={{
                  transform: isHovered && !reduced && pointerPos
                    ? `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(30px)`
                    : isHovered
                      ? "translateZ(30px)"
                      : "none",
                  transition: "transform 0.15s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onPointerEnter={() => handlePointerEnter(stage.id)}
                onPointerMove={(e) => handlePointerMove(stage.id, e)}
                onPointerLeave={handlePointerLeave}
              >
                <span className="stage-glare" aria-hidden="true" />
                <span className="stage-shine" aria-hidden="true" />
                <div className="stage-card-top">
                  <span className="stage-icon">
                    <StageIcon name={stage.icon} />
                  </span>
                  <span className="stage-index">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
                <ul className="stage-examples" aria-label={`${stage.title} example skills`}>
                  {stage.examples.map((example) => (
                    <li key={example}>
                      <code>{example}</code>
                    </li>
                  ))}
                </ul>
                {stage.id === "learning" && (
                  <div className="study-plan" aria-hidden="true">
                    <span>Diagnose</span>
                    <span>Plan</span>
                    <span>Practice</span>
                    <span>Retest</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
