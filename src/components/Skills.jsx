import { ArrowRight } from "lucide-react";

const skillGroups = [
  {
    num: "01",
    title: "Programming",
    items: [
      "Python",
      "AI/ML Fundamentals",
      "Object-Oriented Programming",
      "DSA (Basics)",
    ],
  },
  {
    num: "02",
    title: "Web Development",
    items: [
      "Full-Stack Development",
      "Responsive UI Design",
      "RESTful APIs",
      "Database Management",
      "Git / GitHub",
    ],
  },
  {
    num: "03",
    title: "Video & Audio",
    items: [
      "Premiere Pro",
      "DaVinci Resolve",
      "Final Cut Pro",
      "Color Grading",
      "Noise Reduction",
      "Dialogue EQ",
    ],
  },
  {
    num: "04",
    title: "Motion & VFX",
    items: [
      "After Effects",
      "Keyframe Animation",
      "Compositing",
      "Masking",
      "Lower Thirds",
      "Title Animations",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-block">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 03 / CAPABILITIES ]</span>
          <span className="meta-arrow">
            <span>Tech & Craft</span>
            <ArrowRight size={15} />
          </span>
        </div>

        <div className="section-header-split">
          <h2 className="display-title section-heading">
            TECHNICAL <span className="serif-accent">Skills</span>
          </h2>
          <p className="section-subcopy">
            Four core pillars spanning full-stack software engineering, AI
            foundations, and post-production motion craft.
          </p>
        </div>

        <div className="skills-grid-4">
          {skillGroups.map((group) => (
            <div key={group.num} className="skill-col">
              <div className="skill-col-top">
                <h3 className="skill-col-title">{group.title}</h3>
                <span className="skill-num">{group.num}</span>
              </div>

              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}