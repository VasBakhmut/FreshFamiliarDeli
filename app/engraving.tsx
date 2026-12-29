"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Engraving({ side, alt }: { side: "bread" | "cheese"; alt: string }) {
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = art.current!;
    const desktop = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    function move(event: PointerEvent) {
      const x = event.clientX / innerWidth;
      const y = event.clientY / innerHeight;
      const near = (side === "bread" ? x : 1 - x) < .25 && y > .55;
      el.style.translate = (x - .5) * 12 + "px " + (y - .5) * 8 + "px";
      el.classList.toggle("near", near);
    }
    function reset() {
      el.style.removeProperty("translate");
      el.classList.remove("near");
    }
    function disconnect() {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      reset();
    }
    function sync() {
      if (!desktop.matches) return disconnect();
      window.addEventListener("pointermove", move);
      document.addEventListener("pointerleave", reset);
    }
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      disconnect();
    };
  }, [side]);

  const image = { src: "/" + side + ".webp", width: 850, height: 850, sizes: "33vw", alt };
  return <div ref={art} className={"engraving " + side}>
    {["base", "sprigs"].map(layer =>
      <div key={layer} className={layer} aria-hidden={layer === "sprigs"}>
        <Image {...image} preload={layer === "base"}/>
        <Image {...image} className="glint" aria-hidden="true"/>
      </div>
    )}
  </div>;
}
