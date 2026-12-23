import { useEffect, useState } from "react";
import { ArrowRight, Camera } from "lucide-react";

export default function Hero({ heroPhoto = "/profile.png" }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [heroPhoto]);

  return (
    <section id="top" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />

      <div className="page-shell hero-inner">
        <header className="meta-bar hero-top-bar">
          <span>Creative & Engineering Portfolio</span>
          <a href="#contents" className="meta-arrow">
            <span>Explore</span>
            <ArrowRight size={15} />
          </a>
        </header>

        <div className="hero-stage">
          <div className="hero-float-tags" aria-hidden="true">
            <span className="float-tag tl">[ AI & ML ]</span>
            <span className="float-tag tr">[ FULL-STACK ]</span>
            <span className="float-tag bl">[ MOTION & VFX ]</span>
            <span className="float-tag br">[ DHARMAPURI, IN ]</span>
          </div>

          <h1 className="hero-word hero-word-back">PORTFOLIO</h1>

          <div className="portrait-slot">
            {!imgError ? (
              <img
                src={heroPhoto}
                alt="Aathisakthi T"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="portrait-placeholder">
                <Camera size={26} strokeWidth={1.4} />
                <p>Photo Slot Ready</p>
                <span>Upload via #admin</span>
              </div>
            )}
          </div>

          <span className="hero-word hero-word-front" aria-hidden="true">
            PORTFOLIO
          </span>
        </div>

        <footer className="hero-footer-bar">
          <div>
            <strong>Aathisakthi T</strong>
            <span className="hero-role-sep"> — </span>
            <span className="sub">CSE (AI & ML) • Full-Stack & Motion</span>
          </div>
          <a
            href="https://github.com/aathsakthii1206"
            target="_blank"
            rel="noreferrer"
            className="hero-link"
          >
            github.com/aathsakthii1206
          </a>
        </footer>
      </div>
    </section>
  );
}