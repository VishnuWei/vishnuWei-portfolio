import { ChevronRight } from "lucide-react";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div
      className="project-card card h-100 shadow-sm cursor-pointer project-card-hover"
      onClick={onClick}
      style={{ cursor: "pointer", transition: "all 0.3s ease" }}
    >
      <img
        src={project.images[0]}
        className="card-img-top"
        alt={project.title}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">{project.title}</h5>
        <p className="card-text text-muted small">{project.subtitle}</p>
        <div className="mb-3">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="badge bg-primary me-2 mb-2">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="card-footer bg-transparent">
        <button className="btn btn-sm btn-outline-primary w-100">
          View Details <ChevronRight style={{ width: "16px", height: "16px" }} />
        </button>
      </div>
    </div>
  );
}
