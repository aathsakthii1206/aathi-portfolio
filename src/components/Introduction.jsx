import { ArrowRight } from "lucide-react";

export default function Introduction() {
  return (
    <section id="intro" className="section-block">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 02 / ABOUT ME ]</span>
          <span className="meta-arrow">
            <span>Profile</span>
            <ArrowRight size={15} />
          </span>
        </div>

        <div className="intro-visual-wrap">
          <div className="intro-banner-box">
            <div className="intro-banner-tags">
              <span>[ CSE — AI & ML ]</span>
              <span>[ FULL-STACK WEB ]</span>
              <span>[ POST-PRODUCTION ]</span>
            </div>
            <p className="intro-quote serif-accent">
              Engineering responsive software & directing clean visual
              motion.
            </p>
          </div>
          <h2 className="display-title intro-overlap-title">INTRODUCTION</h2>
        </div>

        <p className="intro-summary">
          Computer Science & Engineering (AI & ML) student with hands-on
          experience in full-stack web development, AI model integration, and
          digital post-production. Builds responsive web platforms with RESTful
          APIs, with added skills in video editing, motion graphics, and visual
          effects. NPTEL-certified in Human-Computer Interaction (HCI).
        </p>

        <div className="snapshot-row">
          <div className="snapshot-cell">
            <span className="snapshot-label">[ PRIMARY FOCUS ]</span>
            <p className="snapshot-value">Full-Stack Web & AI/ML</p>
          </div>
          <div className="snapshot-cell">
            <span className="snapshot-label">[ NPTEL HCI ]</span>
            <p className="snapshot-value">Elite + Silver (85%)</p>
          </div>
          <div className="snapshot-cell">
            <span className="snapshot-label">[ BASED IN ]</span>
            <p className="snapshot-value">Dharmapuri, Tamil Nadu</p>
          </div>
        </div>
      </div>
    </section>
  );
}