"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRACTICE } from "./data";

gsap.registerPlugin(ScrollTrigger);

export function TiltCard({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 10}deg`);
    el.style.setProperty("--rx", `${-y * 10}deg`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="card-shell" style={{ display: "grid" }}>
      <a ref={ref} href={href} className="card" onPointerMove={move} onPointerLeave={leave}>
        {children}
      </a>
    </div>
  );
}

type Key = keyof typeof PRACTICE;

const STEP_MS = 4200;

export function Practice() {
  const keys = Object.keys(PRACTICE) as Key[];
  // One flat sequence: Hypnotherapy 1-3, then Yoga 1-3, then loop.
  const seq = keys.flatMap((k) => PRACTICE[k].steps.map((s, i) => ({ k, i, img: s.img })));
  const [pos, setPos] = useState(0);
  const [prevImg, setPrevImg] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 5, width: 0 });
  // "scroll": desktop — section is pinned and scrolling drives every step before the page moves on.
  // "auto": phones / reduced motion — steps auto-play.
  const [mode, setMode] = useState<"auto" | "scroll">("auto");
  const posRef = useRef(0);
  const barRef = useRef<HTMLElement | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const cur = seq[pos];
  const tab = cur.k;
  const step = cur.i;
  const steps = PRACTICE[tab].steps;

  const show = (n: number) => {
    if (n === posRef.current) return;
    setPrevImg(seq[posRef.current].img);
    posRef.current = n;
    setPos(n);
  };

  const go = (next: number) => {
    const n = (next + seq.length) % seq.length;
    const st = stRef.current;
    if (mode === "scroll" && st) {
      // jump the scroll position to the start of that step
      const y = st.start + ((n + 0.04) / seq.length) * (st.end - st.start);
      document.dispatchEvent(new CustomEvent("batin:scrollto", { detail: y }));
      return;
    }
    show(n);
  };

  // Desktop: pin this section; scroll progress walks through every step, then releases.
  useEffect(() => {
    const section = rootRef.current?.closest("section");
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      setMode("scroll");
      const headerH = () => document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 84;
      const n = seq.length;
      const st = ScrollTrigger.create({
        trigger: section,
        start: () => `top ${headerH()}`,
        end: () => `+=${Math.round(window.innerHeight * 0.6 * n)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress * n;
          const idx = Math.min(n - 1, Math.floor(p));
          const local = self.progress >= 1 ? 1 : Math.min(1, p - idx);
          show(idx);
          if (barRef.current) barRef.current.style.transform = `scaleX(${local})`;
        },
      });
      stRef.current = st;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        st.kill();
        stRef.current = null;
        setMode("auto");
      };
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Only play while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting && e.intersectionRatio > 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Advance only after the current step's progress has fully completed.
  useEffect(() => {
    if (mode !== "auto" || !running || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => show((posRef.current + 1) % seq.length), STEP_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos, running, paused, mode]);

  useLayoutEffect(() => {
    const btn = tabsRef.current?.querySelector<HTMLButtonElement>(`[data-k="${tab}"]`);
    if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [tab]);

  const playing = running && !paused;

  return (
    <div className="practice-grid" ref={rootRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="practice-media" data-unveil>
        {seq.map((s, n) => (
          <img
            key={s.img}
            src={s.img}
            alt=""
            loading="lazy"
            className={n === pos ? "on" : s.img === prevImg ? "was" : ""}
          />
        ))}
      </div>
      <div className="practice-copy">
        <h2 className="h2" data-split>
          <span className="split-line"><span>The way</span></span>
          <span className="split-line"><span><em>inward</em></span></span>
        </h2>
        <div className="tabs" role="tablist" ref={tabsRef} data-reveal="0.1">
          <span className="pill" style={{ left: pill.left, width: pill.width }} />
          {keys.map((k) => (
            <button
              key={k}
              data-k={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => go(seq.findIndex((s) => s.k === k))}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="steps" data-reveal="0.2">
          {steps.map((s, i) => {
            const on = i === step;
            return (
              <button
                key={s.t}
                className={`step${on ? " on" : ""}`}
                onClick={() => go(seq.findIndex((x) => x.k === tab && x.i === i))}
              >
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
                <span className="dot" />
                <span className="step-bar" aria-hidden>
                  {mode === "scroll" ? (
                    i < step ? (
                      <i className="scrub" style={{ transform: "scaleX(1)" }} />
                    ) : on ? (
                      <i key={`s${pos}`} className="scrub" ref={(el) => { barRef.current = el; }} style={{ transform: "scaleX(0)" }} />
                    ) : null
                  ) : (
                    on && (
                      <i
                        key={`${pos}`}
                        style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: playing ? "running" : "paused" }}
                      />
                    )
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
