import { ArrowRight } from "lucide-react";

const projects = [
  {
    num: "01",
    category: "[ IoT & EMBEDDED MOBILE SYSTEM ]",
    title: "AGNITUNE — Smart Gas Stove Safety & Flame Control System",
    points: [
      "Developed an ESP32-based smart gas stove prototype with Bluetooth mobile flame control and a servo-based child lock.",
      "Integrated an MQ-2 gas sensor with buzzer alerts above a preset threshold, plus physical button control.",
    ],
    tech: [
      "ESP32",
      "Arduino IDE",
      "BLE",
      "MQ-2 Gas Sensor",
      "MG996R & SG90 Servos",
      "Buzzer",
      "Flutter / Dart",
    ],
  },
  {
    num: "02",
    category: "[ VIDEO POST-PRODUCTION ]",
    title: "Educational Multi-Track Video Production Suite",
    points: [
      "Directed end-to-end post-production of educational videos with consistent pacing and scene continuity.",
      "Designed lower thirds, chapter markers, and synced captions; cleaned audio using noise reduction and EQ.",
    ],
    tech: [
      "Adobe Premiere Pro",
      "Multi-Track Editing",
      "Lower Thirds",
      "Audio EQ",
      "Noise Reduction",
    ],
  },
  {
    num: "03",
    category: "[ MOTION DESIGN & VISUAL EFFECTS ]",
    title: "Motion Graphics & Dynamic VFX Package",
    points: [
      "Designed animated intros, outros, and screen overlays with vector elements and kinetic typography.",
      "Built cinematic transitions using keyframe curves, masking, and multi-layer compositing with color correction.",
    ],
    tech: [
      "Adobe After Effects",
      "Kinetic Typography",
      "Keyframe Curves",
      "Masking",
      "Multi-Layer Compositing",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-block">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 05 / SELECTED WORK ]</span>
          <span className="meta-arrow">
            <span>Case Studies</span>
            <ArrowRight size={15} />
          </span>
        </div>

        <div className="section-header-split">
          <h2 className="display-title section-heading">
            PROJECT <span className="serif-accent">Portfolio</span>
          </h2>
          <p className="section-subcopy">
            Selected builds combining embedded hardware, mobile control, video
            direction, and dynamic VFX.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article key={project.num} className="project-card">
              <div className="project-index">{project.num}</div>

              <div>
                <p className="project-category">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>

                <ul className="project-bullets">
                  {project.points.map((pt) => (
                    <li key={pt}>— {pt}</li>
                  ))}
                </ul>

                <div className="tech-stack-row">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}