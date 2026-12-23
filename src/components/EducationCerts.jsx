import { ArrowRight, Award, GraduationCap } from "lucide-react";

const certifications = [
  {
    title: "Human-Computer Interaction",
    issuer: "NPTEL (SWAYAM) • Jan–Apr 2026",
    badge: "Elite + Silver (85%)",
  },
  {
    title: "AI — Data Engineering Analyst",
    issuer: "NASSCOM via Skill India Digital Hub",
    badge: "16 Sep 2026",
  },
  {
    title: "Foundation of Motion Graphics & VFX",
    issuer: "45-Day Intensive Training Program",
    badge: "Completed",
  },
  {
    title: "HackerRank Skill Certifications",
    issuer:
      "Python (Basic), Frontend Developer (React), Software Engineer Intern",
    badge: "Verified",
  },
];

export default function EducationCerts() {
  return (
    <section id="education" className="section-block">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 06 / CREDENTIALS ]</span>
          <span className="meta-arrow">
            <span>Academic & Training</span>
            <ArrowRight size={15} />
          </span>
        </div>

        <div className="edu-cert-grid">
          <div className="panel-box">
            <div className="panel-head">
              <GraduationCap size={20} color="var(--accent)" />
              <h2 className="panel-title">EDUCATION</h2>
            </div>

            <div className="edu-item">
              <span className="edu-meta">2024 — 2028</span>
              <h4>B.E. Computer Science & Engineering (AI & ML)</h4>
              <p>Erode Sengunthar Engineering College</p>
              <span className="edu-score">CGPA: 6.33</span>
            </div>

            <div className="edu-item">
              <span className="edu-meta">COMPLETED</span>
              <h4>Higher Secondary Certificate (HSC)</h4>
              <p>Government Higher Secondary School, Dharmapuri</p>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-head">
              <Award size={20} color="var(--accent)" />
              <h2 className="panel-title">CERTIFICATIONS</h2>
            </div>

            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert.title} className="cert-item">
                  <div>
                    <strong>{cert.title}</strong>
                    <span>{cert.issuer}</span>
                  </div>
                  <em className="cert-badge">{cert.badge}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}