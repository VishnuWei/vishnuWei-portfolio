import { ChevronRight, ExternalLink } from "lucide-react";
import { Project } from "@/types/project";

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      className="me-1"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.44-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href || href === "#") {
    return (
      <button
        type="button"
        className="btn btn-sm btn-outline-secondary"
        disabled
        title="Coming soon"
      >
        {children}
      </button>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-sm btn-outline-primary"
    >
      {children}
    </a>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-bottom">
            <h5 className="modal-title">{project.title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="d-flex gap-2 mb-4" style={{ overflowX: "auto" }}>
              {project.images.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  style={{
                    height: "300px",
                    borderRadius: "8px",
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
            <p className="text-muted mb-3">{project.subtitle}</p>
            <p>{project.description}</p>

            <h6 className="fw-bold mt-4 mb-3">Technologies</h6>
            <div className="mb-4">
              {project.technologies.map((tech) => (
                <span key={tech} className="badge bg-primary me-2 mb-2">
                  {tech}
                </span>
              ))}
            </div>

            <h6 className="fw-bold mb-3">Key Achievements</h6>
            <ul className="list-unstyled mb-4">
              {project.achievements.map((achievement) => (
                <li key={achievement} className="mb-2">
                  <ChevronRight
                    className="me-2"
                    style={{ width: "16px", height: "16px", color: "#667eea" }}
                  />
                  {achievement}
                </li>
              ))}
            </ul>

            <h6 className="fw-bold mb-3">Links</h6>
            <div className="d-flex gap-2 flex-wrap">
              <LinkButton href={project.links.appStore}>
                <ExternalLink style={{ width: "16px", height: "16px" }} className="me-1" /> App Store
              </LinkButton>
              <LinkButton href={project.links.playStore}>
                <ExternalLink style={{ width: "16px", height: "16px" }} className="me-1" /> Play Store
              </LinkButton>
              <LinkButton href={project.links.github}>
                <GithubIcon /> GitHub
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
