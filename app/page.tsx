import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { Practice, TiltCard } from "@/components/Interactive";
import Hero from "@/components/Hero";
import { EMAIL, FACEBOOK, INSTAGRAM, NAV, OFFERS, WHATSAPP } from "@/components/data";

const Arrow = () => <span className="arrow" aria-hidden>→</span>;

export default function Page() {
  return (
    <>
      <Header />
      <Motion />
      <main>
        <Hero />

        {/* OFFERINGS */}
        <section id="offerings" className="frame tone-cream offers-frame">
          <div className="wrap offer-head">
            <h2 className="h2" data-split>
              <span className="split-line"><span>What we <em>offer</em></span></span>
            </h2>
          </div>
          <div className="wrap" style={{ minHeight: 0 }}>
            <div className="offer-grid" data-cards>
              {OFFERS.map((o) => (
                <TiltCard key={o.title} href={WHATSAPP}>
                  <img src={o.img} alt={o.title} loading="lazy" />
                  {o.tag && <span className="card-tag">{o.tag}</span>}
                  <div className="card-body">
                    <h3>{o.title}</h3>
                    <div className="card-meta">{o.meta.map((m) => <span key={m}>{m}</span>)}</div>
                    <p>{o.text}</p>
                    <span className="card-cta">{o.cta} <Arrow /></span>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* PRACTICE */}
        <section id="practice" className="frame tone-maroon">
          <div className="wrap" style={{ height: "100%" }}>
            <Practice />
          </div>
        </section>

        {/* RETREAT */}
        <section id="retreat" className="frame tone-cream">
          <div className="wrap" style={{ height: "100%" }}>
            <div className="retreat-grid">
              <div className="retreat-media" data-unveil>
                <img src="/img/nyepi.webp" alt="Ulun Danu temple, Bali" data-parallax />
                <div className="retreat-date">
                  <b>18 – 20 March 2026</b>
                  <span>Bali, Indonesia</span>
                </div>
              </div>
              <div className="retreat-side">
                <div className="retreat-copy">
                  <h2 className="h2" data-split>
                    <span className="split-line"><span>Bali Nyepi</span></span>
                    <span className="split-line"><span>Retreat <em>2026</em></span></span>
                  </h2>
                  <p className="lead" data-reveal="0.1" style={{ fontStyle: "italic", fontSize: "clamp(22px,1.8vw,28px)" }}>
                    A pause with a purpose.
                  </p>
                  <p className="lead" data-reveal="0.2">
                    Experience Nyepi consciously, safely and in community — with practices that support body and mind in silence.
                  </p>
                  <div data-reveal="0.3">
                    <a href={WHATSAPP} target="_blank" rel="noopener" className="btn btn--solid">Reserve your place <Arrow /></a>
                  </div>
                </div>
                <div className="retreat-thumbs">
                  <figure data-reveal="0.2"><img src="/img/circle.webp" alt="Group practice at sunset" loading="lazy" /></figure>
                  <figure data-reveal="0.3"><img src="/img/bowls.webp" alt="Singing bowls" loading="lazy" /></figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONNECT */}
        <section id="connect" className="frame frame--last tone-maroon">
          <div className="wrap" style={{ height: "100%" }}>
            <div className="connect-grid">
              <div className="connect-media" data-unveil>
                <img src="/img/courtyard.webp" alt="Batin space" loading="lazy" data-parallax />
              </div>
              <div className="connect-copy">
                <h2 className="h2" data-split>
                  <span className="split-line"><span>Reconnect with</span></span>
                  <span className="split-line"><span>your <em>true self.</em></span></span>
                </h2>
                <blockquote className="quote" data-reveal="0.15">
                  “I would love to connect with you and work together through BATIN.”
                  <cite>— Brigitta Sasya</cite>
                </blockquote>
                <div className="connect-actions" data-reveal="0.25">
                  <a href={WHATSAPP} target="_blank" rel="noopener" className="btn btn--solid">WhatsApp <Arrow /></a>
                  <a href={EMAIL} className="btn">Email us</a>
                  <a href={INSTAGRAM} target="_blank" rel="noopener" className="btn">Instagram</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-top">
          <a href="#home" className="footer-logo" aria-label="Batin Wellness — home">
            <img src="/img/logo.png" alt="Batin Wellness" width={83} height={62} />
          </a>
          <nav aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="link-draw">{n.label}</a>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={EMAIL} className="link-draw">support@batinwellness.com</a>
            <div className="footer-social">
              <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3z"/></svg>
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="wrap">
            <span>© 2026 Batin Wellness · Bali, Indonesia</span>
            <span>Hypnotherapy · Yoga · Retreats</span>
          </div>
        </div>
      </footer>
    </>
  );
}
