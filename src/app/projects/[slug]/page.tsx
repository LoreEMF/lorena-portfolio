import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/content/portfolio";
import { displayName, getSiteUrl } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectVisual } from "@/components/art/project-visual";
import { Arrow } from "@/components/ui/icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Project study`,
    description: project.description,
    ...(getSiteUrl()
      ? { alternates: { canonical: `/projects/${project.slug}` } }
      : {}),
    openGraph: {
      title: `${project.title} — ${displayName}`,
      description: project.description,
    },
  };
}

function ProjectCaseStudy({ project }: { project: Project }) {
  const projectNumber = String(
    projects.findIndex((item) => item.slug === project.slug) + 1,
  ).padStart(2, "0");
  return (
    <>
      <SiteHeader detail />
      <main id="main-content" className="project-page">
        <div className="container">
          <Link className="project-breadcrumb" href="/#projects">
            <Arrow direction="left" /> Back to projects
          </Link>
          <div className="detail-hero">
            <div className="detail-title">
              <p className="eyebrow">{project.category}</p>
              <h1>
                <span>{projectNumber} /</span>
                {project.title}
              </h1>
              <p className="detail-subtitle">{project.summary}</p>
              <p className="detail-description">{project.description}</p>
              <div className="tag-row">
                {project.technologies.map((tool) => (
                  <span className="tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
              <p className="detail-status">
                <span className="status-dot" />
                {project.status} · Current scope documented below
              </p>
            </div>
            <div className="detail-visual">
              {project.video ? (
                <video
                  controls
                  preload="metadata"
                  poster={project.videoPoster ?? undefined}
                  aria-label={`${project.title} real project demo`}
                >
                  <source src={project.video} type="video/mp4" />
                  <track
                    kind="captions"
                    srcLang="en"
                    label="English"
                    src={`/videos/${project.slug}.vtt`}
                  />
                  Your browser does not support embedded video.
                </video>
              ) : (
                <>
                  <ProjectVisual visual={project.visual} />
                  <div className="demo-placeholder">
                    <span className="small-cross">+</span>
                    <p>
                      Real project video to be added.
                      <br />
                      <span>
                        The illustration above is a concept study, not a project
                        result.
                      </span>
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
          <nav className="detail-nav" aria-label="Project sections">
            {[
              ["overview", "Overview"],
              ["problem", "Problem"],
              ["architecture", "Architecture"],
              ["approach", "Approach"],
              ["technologies", "Technologies"],
              ["evidence", "Evidence"],
              ["learnings", "Learnings"],
              ["next", "Next steps"],
              ["resources", "Resources"],
            ].map(([id, label]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="detail-body">
            <div className="detail-content">
              <section
                className="case-section"
                id="overview"
                aria-labelledby="overview-title"
              >
                <h2 id="overview-title">
                  <span>01</span> Project overview
                </h2>
                <p>{project.description}</p>
                <div className="status-columns">
                  <div className="status-panel">
                    <h3>Implemented</h3>
                    <ul>
                      {project.implemented.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="status-panel status-panel-planned">
                    <h3>Planned · not implemented</h3>
                    <ul>
                      {project.planned.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
              <section
                className="case-section"
                id="problem"
                aria-labelledby="problem-title"
              >
                <h2 id="problem-title">
                  <span>02</span> Problem & objectives
                </h2>
                <p>{project.problem}</p>
                <ul>
                  {project.objectives.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section
                className="case-section"
                id="architecture"
                aria-labelledby="architecture-title"
              >
                <h2 id="architecture-title">
                  <span>03</span> Technical architecture
                </h2>
                <p>{project.architectureSummary}</p>
                <div
                  className="architecture"
                  role="img"
                  aria-label={project.architecture
                    .map((step) => step.title)
                    .join(", followed by ")}
                >
                  {project.architecture.map((step, index) => (
                    <Fragment key={step.label}>
                      {index > 0 && <Arrow />}
                      <div className="architecture-step">
                        <span>{step.label}</span>
                        <strong>{step.title}</strong>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <p className="case-note">{project.architectureNote}</p>
              </section>
              <section
                className="case-section"
                id="approach"
                aria-labelledby="approach-title"
              >
                <h2 id="approach-title">
                  <span>04</span> Implementation & approach
                </h2>
                <p>{project.implementationSummary}</p>
                <div className="approach-list">
                  {project.approach.map((step, index) => (
                    <div className="approach-item" key={step.title}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="case-note" style={{ marginTop: 22 }}>
                  {project.implementationNote}
                </p>
              </section>
              <section
                className="case-section"
                id="technologies"
                aria-labelledby="technologies-title"
              >
                <h2 id="technologies-title">
                  <span>05</span> Technologies
                </h2>
                <p>The confirmed tools used or explored in this project.</p>
                <div className="tag-row">
                  {project.technologies.map((tool) => (
                    <span className="tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="case-note" style={{ marginTop: 17 }}>
                  {project.technologyNote}
                </p>
              </section>
              <section
                className="case-section"
                id="evidence"
                aria-labelledby="evidence-title"
              >
                <h2 id="evidence-title">
                  <span>06</span> Results & evidence
                </h2>
                <p>{project.evidenceSummary}</p>
                <div className="evidence-list">
                  {project.evidence.map((item) => (
                    <div className="evidence-row" key={item.label}>
                      <strong style={{ fontWeight: 500 }}>{item.label}</strong>
                      <span className={item.value ? "" : "pending"}>
                        {item.value ?? "To be added"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
              <section
                className="case-section"
                id="learnings"
                aria-labelledby="learnings-title"
              >
                <h2 id="learnings-title">
                  <span>07</span> Challenges & learnings
                </h2>
                <p>{project.learningSummary}</p>
                <div className="evidence-list">
                  {project.learnings.map((item) => (
                    <div className="evidence-row" key={item.title}>
                      <strong style={{ fontWeight: 500 }}>{item.title}</strong>
                      <span className={item.value ? "" : "pending"}>
                        {item.value ?? "To be documented"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
              <section
                className="case-section"
                id="next"
                aria-labelledby="next-title"
              >
                <h2 id="next-title">
                  <span>08</span> Future improvements
                </h2>
                <p>
                  These capabilities are planned. They are separate from the
                  functional pipeline described above.
                </p>
                <ul>
                  {project.planned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section
                className="case-section"
                id="resources"
                aria-labelledby="resources-title"
              >
                <h2 id="resources-title">
                  <span>09</span> GitHub & demo
                </h2>
                {project.github || project.demoUrl ? (
                  <div className="button-row">
                    {project.github && (
                      <a
                        className="button button-outline"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View repository <Arrow direction="up-right" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        className="button button-pink"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open demo <Arrow direction="up-right" />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="resource-pending">
                    <span className="small-cross">+</span>
                    <p>
                      Repository and demo links to be added.
                      <span>
                        Real project materials will be linked here when
                        available.
                      </span>
                    </p>
                  </div>
                )}
              </section>
            </div>
            <aside className="detail-aside" aria-label="Project at a glance">
              <p className="eyebrow">AT A GLANCE</p>
              <dl>
                <div>
                  <dt>PROJECT TYPE</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>STATUS</dt>
                  <dd>{project.status}</dd>
                </div>
                <div>
                  <dt>TOOLKIT</dt>
                  <dd>
                    <div className="tag-row">
                      {project.technologies.map((tool) => (
                        <span className="tag" key={tool}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </dd>
                </div>
              </dl>
              <p>{project.scopeNote}</p>
            </aside>
          </div>
          <div className="case-next">
            <p>Curiosity keeps the work moving.</p>
            <Link className="button button-outline" href="/#contact">
              Start a conversation <Arrow direction="up-right" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter detail />
    </>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
