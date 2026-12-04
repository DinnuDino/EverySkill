import { useEffect, useState } from "react";

const sections = ["top", "lifecycle", "catalog", "workspaces", "install", "source"];

export function useActiveSection() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const marker = window.innerHeight * 0.34;
      let current = "top";
      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}
