import { downloadResumePdf } from "../downloadResume";
import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Camera,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

function LinkedinIcon({ size = 17, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 17, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const contactLinks = [
  {
    label: "Email",
    value: "aathisakthi1206@gmail.com",
    href: "mailto:aathisakthi1206@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 9488757560",
    href: "tel:+919488757560",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/aathi-sakthi-aba777415",
    href: "https://www.linkedin.com/in/aathi-sakthi-aba777415",
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/aathsakthii1206",
    href: "https://github.com/aathsakthii1206",
    icon: GithubIcon,
    external: true,
  },
];

export default function Contact({
  avatarPhoto = "/avatar.png",
  resumeUrl = "/resume.pdf",
  resumeName = "Aathisakthi_T_Resume.pdf",
}) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [avatarPhoto]);

  return (
    <footer id="contact" className="contact-section">
      <div className="page-shell">
        <div className="meta-bar">
          <span>[ 07 / COLLABORATION ]</span>
          <a href="#top" className="meta-arrow">
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </a>
        </div>

        <div className="contact-grid">
          <div>
            <h2 className="display-title contact-title">
              LET'S BUILD
              <br />
              <span className="serif-accent">Together</span>
            </h2>
            <p className="contact-lead">
              Open to full-stack web development internships, AI/ML projects,
              and freelance video editing or motion graphics collaborations.
            </p>

            <div className="contact-links">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="contact-link-row"
                  >
                    <span className="contact-link-left">
                      <Icon size={17} color="var(--accent)" />
                      <span>
                        <small className="contact-link-label">
                          {item.label}
                        </small>
                        <strong className="contact-link-val">
                          {item.value}
                        </strong>
                      </span>
                    </span>
                    <ArrowUpRight size={17} className="contact-arrow-icon" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="contact-card-right">
            <div className="contact-circle-slot">
              {!imgError ? (
                <img
                  src={avatarPhoto}
                  alt="Aathisakthi T"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="contact-circle-placeholder">
                  <Camera size={24} strokeWidth={1.4} />
                  <span>avatar.png</span>
                </div>
              )}
            </div>

            <h3 className="contact-name">AATHISAKTHI T</h3>
            <p className="contact-location">
              <MapPin size={14} color="var(--accent)" />
              <span>Dharmapuri, Tamil Nadu, India</span>
            </p>

            <div className="contact-actions">
              <a
                href="mailto:aathisakthi1206@gmail.com"
                className="pill-btn pill-solid contact-cta"
              >
                Send an Email
              </a>
              <a
                href={resumeUrl}
                onClick={(e) => downloadResumePdf(e, resumeUrl, resumeName)}
                className="pill-btn pill-outline contact-cta"
              >
                <Download size={15} style={{ marginRight: "8px" }} />
                Download Resume
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <a href="#admin" title="Admin Panel" style={{ opacity: 0.75 }}>
            © {new Date().getFullYear()} AATHISAKTHI T
          </a>
          <span>CSE (AI & ML) • FULL-STACK • MOTION & VFX</span>
        </div>
      </div>
    </footer>
  );
}