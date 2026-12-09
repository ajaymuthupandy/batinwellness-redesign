"use client";

import { useEffect, useState } from "react";
import { NAV } from "./data";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener("batin:navigate", close);
    return () => document.removeEventListener("batin:navigate", close);
  }, []);

  return (
    <>
      <header className="header">
        <div className="wrap">
          <a href="#home" aria-label="Batin Wellness — home">
            <img src="/img/logo.png" alt="Batin Wellness" width={83} height={62} style={{ height: 64, width: "auto" }} />
          </a>
          <nav className="nav nav--desk" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="link-draw">
                {n.label}
              </a>
            ))}
            <a href="#connect" className="btn btn--solid" style={{ height: 48, fontSize: 19 }}>
              Book a session
            </a>
          </nav>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <nav className={`mnav${open ? " open" : ""}`} aria-hidden={!open} aria-label="Mobile">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} tabIndex={open ? 0 : -1}>
            {n.label}
          </a>
        ))}
      </nav>
    </>
  );
}
