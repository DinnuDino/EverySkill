import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";
import { registerLenis } from "./lib/scroll";
import { Nav } from "./components/Nav";
import { ThreeSiteBackground } from "./components/ThreeSiteBackground";
import { Hero } from "./components/Hero";
import { Lifecycle } from "./components/ThreeLifecycle";
import { Catalog } from "./components/Catalog";
import { Workspaces } from "./components/Workspaces";
import { Install } from "./components/Install";
import { Source } from "./components/Source";
import { Footer } from "./components/Footer";

export default function App() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.92, smoothWheel: true });
    registerLenis(lenis);
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      registerLenis(null);
    };
  }, [reduced]);

  return (
    <>
      <ThreeSiteBackground />
      <div className="app-content">
        <a className="skip-link" href="#lifecycle">
          Skip to the lifecycle
        </a>
        <Nav />
        <main>
          <Hero />
          <Lifecycle />
          <Catalog />
          <Workspaces />
          <Install />
          <Source />
        </main>
        <Footer />
      </div>
    </>
  );
}
