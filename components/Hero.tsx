"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP } from "./data";

const SLIDES = [
  { img: "/img/sound.webp", label: "Hypnotherapy", pos: "60% 50%" },
  { img: "/img/circle-wide.webp", label: "Yoga", pos: "50% 50%" },
  { img: "/img/nyepi.webp", label: "Retreats", pos: "50% 55%" },
];
const DURATION = 6500;

export default function Hero() {
  const [i, setI] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const depthRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), DURATION);
    return () => clearTimeout(t);
  }, [i]);

  // Subtle depth: the photo layer shifts a few pixels against the pointer (it is oversized, so no edges show).
  useEffect(() => {
    const sec = sectionRef.current;
    const layer = depthRef.current;
    if (!sec || !layer || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      layer.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(1.06)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = sec.getBoundingClientRect();
      tx = -((e.clientX - r.left) / r.width - 0.5) * 22;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 14;
    };
    sec.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      sec.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="frame hero">
      <div className="hero-slides" aria-hidden>
        <div className="hero-depth" ref={depthRef}>
          {SLIDES.map((s, n) => (
            <img
              key={s.img}
              src={s.img}
              alt=""
              className={n === i ? "on" : ""}
              style={{ objectPosition: s.pos }}
              fetchPriority={n === 0 ? "high" : "low"}
            />
          ))}
        </div>
      </div>
      <div className="hero-shade" aria-hidden />

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title" data-split>
            <span className="split-line"><span>Inner peace,</span></span>
            <span className="split-line"><span><em>from within.</em></span></span>
          </h1>
          <p className="lead" data-reveal style={{ maxWidth: "34ch" }}>
            <em>/ba.tin/</em> — Javanese Sanskrit for psyche, soul, inwardly. Hypnotherapy, yoga and retreats in Bali.
          </p>
          <div className="hero-actions" data-reveal>
            <a href="#offerings" className="btn btn--solid">Explore offerings <span className="arrow" aria-hidden>→</span></a>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="btn">Book a session</a>
          </div>
        </div>

        <div className="hero-side" data-reveal>
          <a href="#retreat" className="hero-event">
            <img src="/img/nyepi.webp" alt="" />
            <div>
              <b>Bali Nyepi Retreat</b>
              <span>18 – 20 March 2026</span>
            </div>
            <span className="arrow" aria-hidden>→</span>
          </a>
          <div className="hero-dots" role="tablist" aria-label="Hero images">
            {SLIDES.map((s, n) => (
              <button
                key={s.label}
                role="tab"
                aria-selected={n === i}
                className={n === i ? "on" : ""}
                onClick={() => setI(n)}
              >
                <span className="bar"><i key={n === i ? `a${i}` : "x"} style={{ animationDuration: `${DURATION}ms` }} /></span>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
