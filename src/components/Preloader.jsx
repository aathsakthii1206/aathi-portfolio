import { useEffect, useState } from "react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setClosing(true), 120);
        setTimeout(() => setDone(true), 880);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div
      className={`vfx-preloader ${closing ? "is-closing" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader-curtain curtain-top" />
      <div className="preloader-curtain curtain-bottom" />

      <div className="preloader-core">
        <p className="preloader-tag">[ RENDERING PORTFOLIO // VFX PIPELINE ]</p>
        <h1 className="display-title preloader-name">AATHISAKTHI T</h1>

        <div className="preloader-bar-wrap">
          <div
            className="preloader-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="preloader-meta">
          <span>AI & ML • FULL-STACK • MOTION</span>
          <span className="preloader-pct">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}