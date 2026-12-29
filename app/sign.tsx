"use client";

import { useRef, useState } from "react";

function Logo() {
  return <svg viewBox="0 0 540 156" role="img" aria-label="Fresh & Familiar Deli, a roof above two ears of wheat">
    <defs>
      <linearGradient id="metal" x2="0" y2="1">
        <stop stopColor="#ffeab1"/><stop offset=".58" stopColor="#efba4e"/><stop offset="1" stopColor="#ffda79"/>
      </linearGradient>
      <g id="wheat" fill="url(#metal)">
        <path d="M95 123h105v2H95zm34 1q-11-9-25 0 14 8 25 0"/>
        {[0,1,2,3,4].map(i=><path key={i} transform={`translate(${i*11} 0)`} d="M135 123q-11 0-16-10 12 0 16 10m0 2q-11 0-16 10 12 0 16-10"/>)}
      </g>
    </defs>
    <path fill="url(#metal)" d="M212 45 270 14 300 30V22H297V18H312V22H309V35L328 45H312L270 22 228 45Z"/>
    <path fill="currentColor" d="M262 32h7v7h-7zm9 0h7v7h-7zm-9 9h7v7h-7zm9 0h7v7h-7z"/>
    <g textAnchor="middle" fontWeight="700">
      <text x="270" y="94" fontSize="44" textLength="477" lengthAdjust="spacingAndGlyphs" fill="currentColor">FRESH <tspan fill="url(#metal)">&amp;</tspan> FAMILIAR</text>
      <text x="277" y="134" fontSize="30" letterSpacing="14" fill="url(#metal)">DELI</text>
    </g>
    <use href="#wheat"/><use href="#wheat" transform="translate(540 0) scale(-1 1)"/>
  </svg>;
}

export default function Sign() {
  const [back, flip] = useState(false);
  const drag = useRef<number | null>(null);
  const moved = useRef(false);

  function settle(el: HTMLButtonElement) {
    drag.current = null;
    el.style.removeProperty("--lean");
  }

  return <button className="sign" type="button"
    aria-label={back ? "New owner Dhruvkumar Panchal. Flip back to the deli sign" : "Flip the sign to meet the new owner"}
    onPointerDown={e=>{
      moved.current = false;
      drag.current = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={e=>{
      const el = e.currentTarget;
      let angle = e.nativeEvent.offsetX / el.clientWidth * 4 - 2;
      if (drag.current !== null) {
        const dx = e.clientX - drag.current;
        if (Math.abs(dx) > 7) moved.current = true;
        angle = -Math.max(-9, Math.min(9, dx / 9));
      } else if (e.pointerType !== "mouse") return;
      el.style.setProperty("--lean", angle + "deg");
    }}
    onPointerUp={e=>settle(e.currentTarget)}
    onPointerCancel={e=>settle(e.currentTarget)}
    onPointerLeave={e=>settle(e.currentTarget)}
    onClick={e=>{ if (!moved.current || !e.detail) flip(!back); }}>
    <span className="rig">
      <span className={back ? "board flipped" : "board"}>
        <span className="face"><Logo/></span>
        <span className="face reverse"><small>New owner</small>Dhruvkumar Panchal</span>
      </span>
    </span>
  </button>;
}
