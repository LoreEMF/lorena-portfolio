import Link from "next/link";
import { projects } from "@/content/portfolio";
import { ProjectVisual } from "./art/project-visual";
import { Arrow } from "./ui/icon";

export function ProjectList({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <article className="project-card" key={project.slug} data-reveal>
          <div className="project-card-copy">
            <div className="project-topline">
              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-status">
                <span />
                {project.status}
              </span>
            </div>
            <p className="eyebrow project-category">{project.category}</p>
            <Heading>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </Heading>
            <p className="project-tagline">{project.summary}</p>
            <p className="project-description">{project.description}</p>
            <div className="tag-row">
              {project.technologies.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
            <Link
              className="project-link text-link"
              href={`/projects/${project.slug}`}
            >
              Explore the project{" "}
              <span className="circle-arrow">
                <Arrow direction="up-right" />
              </span>
            </Link>
            {project.github && (
              <a
                className="text-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <Arrow direction="up-right" />
              </a>
            )}
          </div>
          <Link
            className="project-visual-link"
            href={`/projects/${project.slug}`}
          >
            <span className="sr-only">
              Read the {project.title} case study.
            </span>
            <ProjectVisual visual={project.visual} decorative />
            <span className="project-visual-note">
              {project.visual === "visionops"
                ? "FROM PIXELS TO UNDERSTANDING"
                : "A CLOSER LOOK AT THE WORK"}{" "}
              <Arrow direction="up-right" />
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
