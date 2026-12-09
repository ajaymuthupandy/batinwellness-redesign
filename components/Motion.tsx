"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Footer height -> CSS var so the last section + footer fill exactly one screen.
    const footer = document.querySelector<HTMLElement>(".footer");
    const ro = new ResizeObserver(() => {
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);

    const headerH = () => document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 76;

    // Smooth scroll (normal, free scrolling)
    const lenis = reduce ? null : new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Anchor clicks land the target section exactly under the header.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("batin:navigate"));
      history.replaceState(null, "", `#${id}`);
      // A pinned section lives inside a pin-spacer whose top is where the pin starts.
      const anchor = (el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el) as HTMLElement;
      const y = id === "home" ? 0 : anchor.getBoundingClientRect().top + window.scrollY - headerH();
      if (lenis) lenis.scrollTo(y, { duration: 1.2, force: true });
      else window.scrollTo({ top: y });
    };
    document.addEventListener("click", onClick);
    const onScrollTo = (e: Event) => {
      const y = (e as CustomEvent<number>).detail;
      if (lenis) lenis.scrollTo(y, { duration: 1, force: true });
      else window.scrollTo({ top: y });
    };
    document.addEventListener("batin:scrollto", onScrollTo);

    const ctx = gsap.context(() => {
      if (reduce) return;

      // Hero plays on load, not on scroll.
      const hero = document.getElementById("home");
      if (hero) {
        const tl = gsap.timeline({ delay: 0.1 });
        tl.from(hero.querySelectorAll(".split-line > span"), { yPercent: 115, rotate: 3, duration: 1.1, ease: "power4.out", stagger: 0.09 })
          .from(hero.querySelectorAll("[data-reveal]"), { y: 24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }, 0.35);
      }
      const outsideHero = (el: Element) => !el.closest("#home");

      // Split headings: lines rise from their own clip box.
      gsap.utils.toArray<HTMLElement>("[data-split]").filter(outsideHero).forEach((el) => {
        gsap.from(el.querySelectorAll(".split-line > span"), {
          yPercent: 115,
          rotate: 3,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Simple reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(outsideHero).forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          delay: Math.min(Number(el.dataset.reveal || 0), 0.2),
          scrollTrigger: { trigger: el, start: "top bottom", once: true },
        });
      });

      // 3D card entrance
      gsap.utils.toArray<HTMLElement>("[data-cards]").forEach((wrap) => {
        gsap.from(wrap.querySelectorAll(".card-shell"), {
          rotateX: 22,
          rotateY: -8,
          y: 80,
          opacity: 0,
          transformOrigin: "50% 100%",
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
        });
      });

      // Clip-path reveal of framed media
      gsap.utils.toArray<HTMLElement>("[data-unveil]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 10% 14% 10% round 22px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            duration: 1.4,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      // Hero: photo drifts slower than the page while the hero scrolls away (stays inside its frame).
      gsap.to(".hero-slides", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true },
      });

      // Parallax inside its own frame (image is oversized, frame clips it)
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
        gsap.fromTo(img, { yPercent: -5 }, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);

    // Respect a hash on first load
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) requestAnimationFrame(() => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - headerH() }));
    }

    return () => {
      ctx.revert();
      ro.disconnect();
      document.removeEventListener("click", onClick);
      document.removeEventListener("batin:scrollto", onScrollTo);
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
