import { useEffect, useState } from "react";

const themes = [
  { id: "acid", name: "Poster", swatch: "linear-gradient(135deg, #e2ff00, #a3e635)" },
  { id: "ember", name: "Ember", swatch: "linear-gradient(135deg, #ff5c28, #9e1030)" },
  { id: "cyber", name: "Cyber", swatch: "linear-gradient(135deg, #00f0ff, #ff2e93)" },
  { id: "violet", name: "Violet", swatch: "linear-gradient(135deg, #a855f7, #ec4899)" },
  { id: "matrix", name: "Matrix", swatch: "linear-gradient(135deg, #10b981, #22d3ee)" },
  { id: "liquid", name: "Glass", swatch: "linear-gradient(135deg, #ffffff, #3b82f6)" },
];

export default function ThemeSwitcher() {
  const [active, setActive] = useState(
    () => localStorage.getItem("portfolio-theme") || "acid"
  );
  const [open, setOpen] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", active);
    localStorage.setItem("portfolio-theme", active);
  }, [active]);

  const current = themes.find((t) => t.id === active) || themes[0];

  return (
    <aside className={`theme-dock ${open ? "is-open" : ""}`} aria-label="Theme switcher">
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={() => setOpen((prev) => !prev)}
        title="Switch Theme"
      >
        <span className="theme-dot" style={{ background: current.swatch }} />
        <span className="theme-toggle-label">THEME</span>
      </button>

      {open && (
        <div className="theme-options">
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`theme-chip ${active === t.id ? "is-active" : ""}`}
            >
              <span className="theme-dot" style={{ background: t.swatch }} />
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}