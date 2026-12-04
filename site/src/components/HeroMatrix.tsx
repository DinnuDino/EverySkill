import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const TOTAL = 708;

export function HeroMatrix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let stepX = 0;
    let stepY = 0;
    let frame = 0;
    let visible = true;
    let last = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;

    const measure = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(10, Math.floor(width / (width < 640 ? 22 : 27)));
      rows = Math.ceil(TOTAL / cols);
      stepX = width / (cols + 1);
      stepY = height / (rows + 1);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const dot = width < 640 ? 1.15 : width < 1100 ? 1.4 : 1.6;
      const bandX = reduced ? -999 : ((time * 0.042) % (width + 420)) - 210;
      const drift = reduced ? 0 : Math.min((time - last) / 16.67, 3);
      last = time;
      currentX += (pointerX - currentX) * 0.045 * drift;
      currentY += (pointerY - currentY) * 0.045 * drift;

      for (let i = 0; i < TOTAL; i += 1) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = stepX + col * stepX + currentX * (0.35 + (row / rows) * 0.65);
        const y = stepY + row * stepY + currentY * (0.35 + (col / cols) * 0.65);
        const distance = Math.abs(x - bandX);
        const wave = reduced ? 0 : Math.max(0, 1 - distance / 190);
        const base = 0.1 + (col % 7 === 0 ? 0.035 : 0);
        const alpha = Math.min(0.72, base + wave * 0.6);
        const accent = wave > 0.28 ? (i % 5 === 0 ? "56, 189, 248" : "16, 185, 129") : "244, 244, 245";
        ctx.fillStyle = `rgba(${accent}, ${alpha})`;
        ctx.fillRect(x, y, dot, dot);
      }
    };

    const loop = (time: number) => {
      if (!visible) return;
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced) {
        draw(0);
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      if (reduced) return;
      const rect = parent.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
    };

    const resizeObserver = new ResizeObserver(() => {
      measure();
      if (reduced) draw(0);
    });
    resizeObserver.observe(parent);

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(frame);
      },
      { threshold: 0 }
    );
    intersection.observe(parent);

    window.addEventListener("pointermove", onPointer, { passive: true });
    measure();
    start();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="hero-matrix" aria-hidden="true" />;
}
