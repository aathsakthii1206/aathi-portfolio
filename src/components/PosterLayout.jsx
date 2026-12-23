import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Camera,
  ChevronRight,
  Download,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { downloadResumePdf } from "../downloadResume";

const selectedWorks = [
  {
    num: "01",
    verticalLabel: "IOT & EMBEDDED",
    title: "AGNITUNE",
    subtitle: "Smart Gas Stove Safety & Flame Control",
    desc: "ESP32 Bluetooth flame controller with servo child-lock, MQ-2 gas leak alerts & Flutter app.",
    footer: "ESP32 / BLE / FLUTTER",
    tags: ["ESP32", "MQ-2", "Servos", "Dart"],
    href: "https://github.com/aathsakthii1206",
  },
  {
    num: "02",
    verticalLabel: "FULL-STACK & AI",
    title: "INZOVATE WEB",
    subtitle: "Full-Stack & AI Internship Builds",
    desc: "Responsive web apps, RESTful APIs, database integration & live AI-driven user workflows.",
    footer: "REACT / REST API / AI",
    tags: ["React", "REST API", "DB", "AI"],
    href: "https://github.com/aathsakthii1206",
  },
  {
    num: "03",
    verticalLabel: "VIDEO PRODUCTION",
    title: "EDU SUITE",
    subtitle: "Multi-Track Educational Video Editing",
    desc: "End-to-end editing with synced captions, lower thirds, chapter markers & studio dialogue EQ.",
    footer: "PREMIERE PRO / AUDIO EQ",
    tags: ["Premiere Pro", "Color", "EQ"],
    href: "#contact",
  },
  {
    num: "04",
    verticalLabel: "MOTION & VFX",
    title: "VFX PACKAGE",
    subtitle: "Kinetic Typography & Dynamic VFX",
    desc: "Animated intros, screen overlays, keyframe curves, masking & multi-layer compositing.",
    footer: "AFTER EFFECTS / COMPOSITING",
    tags: ["After Effects", "Masking", "VFX"],
    href: "#contact",
  },
];

const whatIDo = [
  { num: "01", label: "FULL-STACK WEB\n& RESTFUL APIS" },
  { num: "02", label: "AI & MACHINE LEARNING\nINTEGRATION" },
  { num: "03", label: "IOT & EMBEDDED\nPROTOTYPING" },
  { num: "04", label: "VIDEO EDITING &\nCOLOR GRADING" },
  { num: "05", label: "MOTION GRAPHICS\n& DYNAMIC VFX" },
];

const expertiseBars = [
  { name: "FULL-STACK WEB", level: 92 },
  { name: "PYTHON & AI/ML", level: 88 },
  { name: "REST APIS & DB", level: 85 },
  { name: "PREMIERE & RESOLVE", level: 92 },
  { name: "AFTER EFFECTS VFX", level: 90 },
  { name: "ESP32 & IOT", level: 82 },
];

const toolTiles = [
  { code: "Py", name: "Python" },
  { code: "Re", name: "React" },
  { code: "Js", name: "JavaScript" },
  { code: "Fb", name: "Firebase" },
  { code: "Pr", name: "Premiere Pro" },
  { code: "Ae", name: "After Effects" },
  { code: "Dr", name: "DaVinci Resolve" },
  { code: "Fc", name: "Final Cut Pro" },
];

const certifications = [
  "NPTEL HCI — Elite + Silver (85%)",
  "NASSCOM AI Data Engineering Analyst",
  "45-Day Motion Graphics & VFX Foundation",
  "HackerRank: Python • React • SWE Intern",
];

export default function PosterLayout({
  heroPhoto = "/profile.png",
  avatarPhoto = "/avatar.png",
  resumeUrl = "/resume.pdf",
  resumeName = "Aathisakthi_T_Resume.pdf",
}) {
  const [heroErr, setHeroErr] = useState(false);
  const [avatarErr, setAvatarErr] = useState(false);
  const [photoBg, setPhotoBg] = useState("transparent"); // "transparent" | "white" | "glow"

  useEffect(() => setHeroErr(false), [heroPhoto]);
  useEffect(() => setAvatarErr(false), [avatarPhoto]);

  return (
    <div className="poster-canvas">
      {/* ==================== 1. TOP META BAR ==================== */}
      <header id="top" className="poster-topbar">
        <div className="topbar-left">
          <span>SELECT WORKS</span>
          <span className="topbar-year">2026</span>
        </div>
        <div className="topbar-mid">CODE. AI. MOTION.</div>
        <div className="topbar-right">
          <span>BASED IN</span>
          <strong>DHARMAPURI</strong>
          <Globe size={15} className="topbar-globe" />
        </div>
      </header>

      {/* ==================== 2. HERO POSTER SECTION ==================== */}
      <section className="poster-hero">
        <div className="poster-accent-pill" aria-hidden="true" />

        {/* Right Side Barcode + Vertical Badge */}
        <div className="poster-barcode-col" aria-hidden="true">
          <div className="barcode-lines" />
          <p className="barcode-caption">
            CREATIVE
            <br />
            PROBLEM SOLVER
            <br />
            AI & FULL-STACK
            <br />
            VFX BUILDER
          </p>
          <span className="poster-asterisk">✳</span>
        </div>

        {/* Giant PORTFOLIO Headline */}
        <h1 className="poster-giant-word hero-word-back">PORTFOLIO</h1>

        {/* Main Split Grid */}
        <div className="poster-hero-grid">
          <div className="poster-hero-left">
            <p className="poster-hello">HELLO, I'M</p>
            <h2 className="poster-name">
              AATHI
              <br />
              SAKTHI T
            </h2>
            <p className="poster-bio-left">
              I COMBINE FULL-STACK ENGINEERING, AI INTELLIGENCE, AND CINEMATIC
              MOTION CRAFT TO BUILD WORK THAT'S BOLD, FUNCTIONAL, AND BUILT
              TO LAST.
            </p>
          </div>

          <div className="poster-hero-mid">
            <p className="poster-bio-mid">
              B.E. CSE (AI & ML) STUDENT & EX-INZOVATE FULL-STACK AI
              INTERN CRAFTING RESPONSIVE WEB PLATFORMS, IOT SYSTEMS, AND
              HIGH-IMPACT VFX.
            </p>
            <span className="poster-crosshair" aria-hidden="true">+</span>
          </div>

          <div className="poster-hero-portrait-wrap">
            <div className="poster-portrait-halo" aria-hidden="true" />
            <div className={`poster-portrait-box portrait-slot photo-bg-${photoBg}`}>
              {!heroErr ? (
                <img
                  src={heroPhoto}
                  alt="Aathisakthi T"
                  onError={() => setHeroErr(true)}
                />
              ) : (
                <div className="portrait-placeholder">
                  <Camera size={26} />
                  <p>Upload Hero Photo</p>
                  <span>Open #admin</span>
                </div>
              )}
              <div className="photo-bg-switcher" aria-label="Photo background style">
                {[
                  { id: "transparent", label: "CLEAR" },
                  { id: "white", label: "WHITE" },
                  { id: "glow", label: "GLOW" },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPhotoBg(mode.id)}
                    className={`photo-bg-btn ${photoBg === mode.id ? "is-active" : ""}`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
            <span className="poster-vertical-stamp" aria-hidden="true">
              CREATIVE PORTFOLIO // VOL. 2026
            </span>
          </div>
        </div>
      </section>

      {/* ==================== 3. SELECTED WORK (4 COLUMNS) ==================== */}
      <section id="projects" className="poster-section section-block">
        <div className="poster-sec-head">
          <h2 className="poster-sec-title">
            SELECTED WORK <span className="accent-star">✳</span>
          </h2>
          <a
            href="https://github.com/aathsakthii1206"
            target="_blank"
            rel="noreferrer"
            className="poster-view-all"
          >
            <span>VIEW ALL PROJECTS</span>
            <span className="circle-arrow">
              <ChevronRight size={14} />
            </span>
          </a>
        </div>

        <div className="poster-work-grid">
          {selectedWorks.map((work) => (
            <a
              key={work.num}
              href={work.href}
              target={work.href.startsWith("http") ? "_blank" : undefined}
              rel={work.href.startsWith("http") ? "noreferrer" : undefined}
              className="poster-work-card project-card"
            >
              <div className="work-card-main">
                <div className="work-visual-box">
                  <span className="work-big-num">{work.num}</span>
                  <div className="work-visual-overlay">
                    <h3 className="work-title">{work.title}</h3>
                    <p className="work-sub">{work.subtitle}</p>
                    <p className="work-desc">{work.desc}</p>
                    <div className="work-mini-tags">
                      {work.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="work-vertical-tag">{work.verticalLabel}</span>
              </div>
              <div className="work-card-footer">
                <span>{work.footer}</span>
                <ArrowUpRight size={13} />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ==================== 4. WHAT I DO | QUOTE | WIREFRAME GLOBE ==================== */}
      <section id="intro" className="poster-bento-3 section-block">
        {/* Col 1: What I Do */}
        <div className="bento-col bento-whatido">
          <div className="bento-head">
            <h3>WHAT I DO</h3>
            <span className="circle-arrow">
              <ChevronRight size={14} />
            </span>
          </div>
          <ul className="whatido-list">
            {whatIDo.map((item) => (
              <li key={item.num}>
                <span className="whatido-num">{item.num}</span>
                <span className="whatido-text">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 2: Bold Statement */}
        <div className="bento-col bento-quote">
          <h2 className="poster-manifesto">
            GOOD CODE IS
            <br />
            NOT JUST LOGIC.
            <br />
            IT'S IMPACT MADE
            <br />
            <span className="manifesto-brush">VISIBLE.</span>
          </h2>
        </div>

        {/* Col 3: Wireframe Globe + Mission */}
        <div className="bento-col bento-globe-col">
          <div className="globe-box">
            <span className="corner-plus tl">+</span>
            <span className="corner-plus tr">+</span>
            <span className="corner-plus bl">+</span>
            <span className="corner-plus br">+</span>

            <svg
              className="wireframe-globe"
              viewBox="0 0 220 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <ellipse cx="110" cy="60" rx="86" ry="44" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="110" cy="60" rx="60" ry="44" stroke="currentColor" strokeWidth="0.9" />
              <ellipse cx="110" cy="60" rx="30" ry="44" stroke="currentColor" strokeWidth="0.9" />
              <line x1="110" y1="16" x2="110" y2="104" stroke="currentColor" strokeWidth="0.9" />
              <line x1="24" y1="60" x2="196" y2="60" stroke="currentColor" strokeWidth="0.9" />
              <ellipse cx="110" cy="40" rx="76" ry="14" stroke="currentColor" strokeWidth="0.8" />
              <ellipse cx="110" cy="80" rx="76" ry="14" stroke="currentColor" strokeWidth="0.8" />
            </svg>
          </div>

          <div className="mission-box">
            <p>
              I HELP TEAMS & CREATORS STAND OUT THROUGH SCALABLE FULL-STACK
              SOFTWARE, AI AUTOMATION, AND SHARP VISUAL STORYTELLING.
            </p>
            <span className="mission-badge">
              INZOVATE INTERN • NPTEL HCI (85%)
            </span>
          </div>
        </div>
      </section>

      {/* ==================== 5. EDUCATION | EXPERTISE | TOOLS ==================== */}
      <section id="skills" className="poster-bento-creds section-block">
        {/* Education + Certs */}
        <div className="creds-col">
          <h3 className="creds-title">
            EDUCATION <span className="accent-star">✳</span>
          </h3>

          <div className="edu-entry">
            <strong>ERODE SENGUNTHAR ENGINEERING COLLEGE</strong>
            <p>B.E. CSE (AI & MACHINE LEARNING)</p>
            <span>2024 — 2028 • CGPA 6.33</span>
          </div>

          <div className="edu-entry">
            <strong>GOVT. HIGHER SECONDARY SCHOOL, DHARMAPURI</strong>
            <p>HIGHER SECONDARY CERTIFICATE (HSC)</p>
            <span>COMPLETED</span>
          </div>

          <div className="cert-mini-list">
            {certifications.map((c) => (
              <span key={c} className="cert-mini-pill">
                ✦ {c}
              </span>
            ))}
          </div>
        </div>

        {/* Expertise Progress Bars */}
        <div className="creds-col">
          <h3 className="creds-title">
            EXPERTISE <span className="accent-star">✳</span>
          </h3>

          <div className="expertise-bars">
            {expertiseBars.map((bar) => (
              <div key={bar.name} className="exp-bar-row">
                <span className="exp-bar-label">{bar.name}</span>
                <div className="exp-bar-track">
                  <div
                    className="exp-bar-fill"
                    style={{ width: `${bar.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools 2x4 Tiles */}
        <div className="creds-col">
          <h3 className="creds-title">
            TOOLS <span className="accent-star">✳</span>
          </h3>

          <div className="tools-tile-grid">
            {toolTiles.map((tool) => (
              <div key={tool.code} className="tool-tile" title={tool.name}>
                <span className="tool-code">{tool.code}</span>
                <small className="tool-name">{tool.name}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. FOOTER: LET'S CREATE | GET IN TOUCH | ACCENT CARD ==================== */}
      <footer id="contact" className="poster-footer contact-section">
        {/* Left: LET'S CREATE */}
        <div className="footer-left-block">
          <h2 className="footer-giant-cta">
            LET'S <span className="footer-sparkle">✦</span>
            <br />
            <span className="footer-cta-accent">CREATE</span>
          </h2>
          <div className="footer-meta-links">
            <a href="#admin" title="Private Admin Panel">
              © {new Date().getFullYear()} AATHISAKTHI T
            </a>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </div>

        {/* Middle: GET IN TOUCH */}
        <div className="footer-mid-block">
          <div className="bento-head">
            <h3>GET IN TOUCH</h3>
            <span className="circle-arrow">
              <ChevronRight size={14} />
            </span>
          </div>

          <ul className="footer-contact-list">
            <li>
              <Mail size={15} className="fc-icon" />
              <a href="mailto:aathisakthi1206@gmail.com">
                AATHISAKTHI1206@GMAIL.COM
              </a>
            </li>
            <li>
              <Phone size={15} className="fc-icon" />
              <a href="tel:+919488757560">+91 9488757560</a>
            </li>
            <li>
              <Globe size={15} className="fc-icon" />
              <a
                href="https://github.com/aathsakthii1206"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB.COM/AATHSAKTHII1206
              </a>
            </li>
            <li>
              <ArrowUpRight size={15} className="fc-icon" />
              <a
                href="https://www.linkedin.com/in/aathi-sakthi-aba777415"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN / AATHI-SAKTHI
              </a>
            </li>
            <li>
              <MapPin size={15} className="fc-icon" />
              <span>BASED IN DHARMAPURI, INDIA</span>
            </li>
            <li className="fc-available">
              <span className="accent-star">✳</span>
              <span>AVAILABLE FOR INTERNSHIPS & PROJECTS</span>
            </li>
          </ul>
        </div>

        {/* Right: Solid Neon Accent Block (Avatar + Resume Download) */}
        <div className="footer-accent-block">
          <p className="accent-block-top">PROFILE & RESUME</p>

          <div className="accent-avatar-frame">
            {!avatarErr ? (
              <img
                src={avatarPhoto}
                alt="Aathisakthi T"
                onError={() => setAvatarErr(true)}
              />
            ) : (
              <div className="accent-avatar-fallback">
                <Camera size={22} />
                <span>AVATAR</span>
              </div>
            )}
          </div>

          <a
            href={resumeUrl}
            onClick={(e) => downloadResumePdf(e, resumeUrl, resumeName)}
            className="accent-resume-btn"
          >
            <Download size={15} />
            <span>DOWNLOAD RESUME</span>
          </a>

          <p className="accent-block-bottom">LET'S BUILD SOMETHING ICONIC.</p>
        </div>
      </footer>
    </div>
  );
}
