import { ArrowRight } from "lucide-react";

const tocItems = [
  { label: "Introduction", href: "#intro", variant: "outline" },
  { label: "Technical Skills", href: "#skills", variant: "solid" },
  { label: "Experience", href: "#experience", variant: "outline" },
  { label: "Project Portfolio", href: "#projects", variant: "solid" },
  { label: "AGNITUNE (IoT)", href: "#projects", variant: "outline" },
  { label: "Motion & VFX", href: "#projects", variant: "solid" },
  { label: "Education", href: "#education", variant: "outline" },
  { label: "Certifications", href: "#education", variant: "solid" },
  { label: "Contact", href: "#contact", variant: "outline" },
  { label: "Back to Top", href: "#top", variant: "solid" },
];

export default function TableOfContents() {
  return (
    <section id="contents" className="section-block">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 01 / INDEX ]</span>
          <span className="meta-arrow">
            <span>Navigation</span>
            <ArrowRight size={15} />
          </span>
        </div>

        <div className="toc-grid">
          <div>
            <h2 className="display-title toc-heading">
              TABLE OF
              <br />
              CONTENTS
            </h2>
            <p className="toc-desc">
              A structured look at my engineering foundations, full-stack
              development work, AI/ML coursework, and visual post-production
              craft. Jump straight to any section.
            </p>
          </div>

          <nav className="toc-pills" aria-label="Portfolio sections">
            {tocItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`pill-btn ${
                  item.variant === "solid" ? "pill-solid" : "pill-outline"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}