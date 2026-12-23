import { ArrowRight } from "lucide-react";

const highlights = [
  {
    step: "01",
    text: "Engineered and deployed responsive web applications connecting frontend interfaces with backend logic and relational databases.",
  },
  {
    step: "02",
    text: "Developed and integrated RESTful APIs for service communication and automated data workflows.",
  },
  {
    step: "03",
    text: "Implemented AI-driven features in live web platforms to improve user workflows and automation.",
  },
  {
    step: "04",
    text: "Participated in cross-functional sprints, debugging, unit testing, and Git version control.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 04 / WORK EXPERIENCE ]</span>
          <span className="meta-arrow">
            <span>Industry</span>
            <ArrowRight size={15} />
          </span>
        </div>

        <div className="section-header-split">
          <h2 className="display-title section-heading">EXPERIENCE</h2>
          <p className="section-subcopy">
            Hands-on production engineering across full-stack architecture and
            live AI feature integration.
          </p>
        </div>

        <article className="exp-card">
          <div className="exp-header">
            <div>
              <h3 className="exp-role">
                Full Stack Web Development & AI Intern
              </h3>
              <p className="exp-company">Inzovate Technologies Pvt. Ltd.</p>
            </div>
            <span className="exp-date">JUNE 2026 — JULY 2026</span>
          </div>

          <ul className="exp-points">
            {highlights.map((item) => (
              <li key={item.step}>
                <span className="step-pill">{item.step}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}