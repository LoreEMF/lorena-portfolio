import Link from "next/link";
import { profile, projects, skillGroups } from "@/content/portfolio";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealController } from "@/components/reveal";
import { GenerativeField } from "@/components/art/generative-field";
import { PortraitStudy } from "@/components/art/portrait-study";
import { ProjectVisual } from "@/components/art/project-visual";
import { displayName, getSiteUrl } from "@/lib/site";
import { Arrow, Geometry, Spark } from "@/components/ui/icon";

export const metadata = getSiteUrl() ? { alternates: { canonical: "/" } } : {};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <RevealController />
      <main id="main-content">
        <section
          id="home"
          className="hero dark-section"
          aria-labelledby="hero-heading"
        >
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="status-dot" /> {displayName.toUpperCase()} /
                DATA & AI
              </p>
              <h1 id="hero-heading">
                Turning
                <br />
                data into
                <br />
                <em>meaningful</em>
                <br />
                impact<span className="pink-period">.</span>
              </h1>
              <p className="hero-specialties">
                Data Science <span>·</span> AI Engineering <span>·</span>
                <br className="mobile-only" /> Creative Problem Solving
              </p>
              <p className="hero-description">
                An analytical mind. A creative perspective.
                <br />A curiosity for what data can become.
              </p>
              <div className="button-row">
                <a className="button button-pink" href="#projects">
                  View my work <Arrow direction="up-right" />
                </a>
                <a className="button button-outline" href="#about">
                  About me <Arrow />
                </a>
              </div>
            </div>
            <div className="hero-art">
              <GenerativeField />
            </div>
            <div className="hero-bottom">
              <span className="availability">
                <span className="status-dot" />
                {profile.seeking}
              </span>
              <span className="hero-motto">
                ENGINEERING INTELLIGENCE. THINKING CREATIVELY.
              </span>
              <a href="#about" className="scroll-link">
                Scroll to explore <Arrow direction="down" />
              </a>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="about-section light-section"
          aria-labelledby="about-heading"
        >
          <div className="container">
            <div className="section-kicker">
              <span className="eyebrow">
                <span className="section-number">01</span> THE PERSON BEHIND THE
                WORK
              </span>
              <span className="section-aside">A little about me</span>
            </div>
            <div className="about-grid" data-reveal>
              <PortraitStudy />
              <div className="about-copy">
                <span className="eyebrow text-pink">
                  LOGIC. INTUITION. POSSIBILITY.
                </span>
                <h2 id="about-heading">
                  A mix of
                  <br />
                  analytical thinking
                  <br />
                  and{" "}
                  <em>
                    creative
                    <br className="desktop-only" /> curiosity.
                  </em>
                </h2>
                <p>{profile.introduction}</p>
                <p>{profile.about}</p>
                {(profile.education.institution ||
                  profile.education.graduationYear) && (
                  <p>
                    <span className="eyebrow">EDUCATION</span>
                    <br />
                    {profile.education.degree}
                    <br />
                    {[
                      profile.education.institution,
                      profile.education.graduationYear,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                <a className="text-link" href="#skills">
                  Explore my toolkit <Arrow direction="up-right" />
                </a>
              </div>
            </div>
            <div className="about-values" data-reveal>
              {(
                [
                  [
                    "mathematics",
                    "Mathematics",
                    "Finding the underlying patterns.",
                  ],
                  [
                    "technology",
                    "Technology",
                    "Turning understanding into tools.",
                  ],
                  [
                    "creativity",
                    "Creativity",
                    "Making room for a different idea.",
                  ],
                  ["impact", "Real-world impact", "Building with a purpose."],
                ] as const
              ).map(([kind, label, description]) => (
                <div className="about-value" key={kind}>
                  <Geometry kind={kind} />
                  <div>
                    <h3>{label}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="projects-section dark-section"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <div className="section-kicker">
              <span className="eyebrow">
                <span className="section-number">02</span> IDEAS INTO PRACTICE
              </span>
              <Spark />
            </div>
            <div className="section-heading" data-reveal>
              <h2 id="projects-heading">
                Selected <em>work.</em>
              </h2>
              <p>
                Technical exploration, thoughtful decisions,
                <br className="desktop-only" /> and a real-world starting point.
              </p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <article
                  className="project-card"
                  key={project.slug}
                  data-reveal
                >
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
                    <p className="eyebrow project-category">
                      {project.category}
                    </p>
                    <h3>
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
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
                    aria-label={`Read the ${project.title} case study`}
                  >
                    <ProjectVisual visual={project.visual} />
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
            <div className="project-footnote">
              <span className="small-cross">+</span>
              <p>
                A work in progress, in the best sense.
                <br />
                <span>More real projects will find their place here.</span>
              </p>
              <span className="mono">ALWAYS BUILDING. ALWAYS LEARNING.</span>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="skills-section dark-section"
          aria-labelledby="skills-heading"
        >
          <div className="container skills-layout">
            <div className="skills-intro" data-reveal>
              <p className="eyebrow">
                <span className="section-number">03</span> THE TECHNICAL SIDE
              </p>
              <h2 id="skills-heading">
                Skills & <br />
                <em>tools.</em>
              </h2>
              <p>
                The tools behind the ideas. <br />
                Grounded in hands-on project work.
              </p>
              <div className="skills-flourish" aria-hidden="true">
                <Spark />
                <span>
                  CURIOUS BY NATURE.
                  <br />
                  LEARNING BY DOING.
                </span>
              </div>
            </div>
            <div className="skills-grid" data-reveal>
              {skillGroups.map((group) => (
                <div
                  className={`skill-group ${!group.tools.length ? "skill-group-pending" : ""}`}
                  key={group.name}
                >
                  <div className="skill-group-heading">
                    <h3>{group.name}</h3>
                    <span>{group.number}</span>
                  </div>
                  {group.tools.length ? (
                    group.tools.map((tool) => (
                      <div
                        className={`skill-tool skill-${tool.name.toLowerCase()}`}
                        key={tool.name}
                      >
                        <span className="tool-symbol" aria-hidden="true">
                          {tool.symbol}
                        </span>
                        <div>
                          <h4>{tool.name}</h4>
                          <p>{tool.detail}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="skill-pending">
                      <span className="small-cross">+</span>
                      <p>
                        Confirmed tools to be added.
                        <br />
                        <span>
                          This part of my toolkit is not documented yet.
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="contact-section light-section"
          aria-labelledby="contact-heading"
        >
          <div className="container contact-inner">
            <p className="eyebrow">
              <span className="section-number">04</span> GOOD THINGS START WITH
              A CONVERSATION
            </p>
            <div className="contact-copy" data-reveal>
              <h2 id="contact-heading">
                Let’s create
                <br />
                something
                <br />
                <em>meaningful</em> together
                <span className="pink-period">.</span>
              </h2>
              <p>
                I’m looking for my first opportunity in data and AI. <br />
                Have a problem to solve or an idea to explore? Let’s connect.
              </p>
              <div className="contact-links">
                {profile.email ? (
                  <a
                    className="button button-pink"
                    href={`mailto:${profile.email}`}
                  >
                    Email me <Arrow direction="up-right" />
                  </a>
                ) : (
                  <span className="pending-contact">
                    <span>Email</span>
                    <span>Address to be added</span>
                  </span>
                )}
                {profile.linkedin ? (
                  <a
                    className="button button-outline"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <Arrow direction="up-right" />
                  </a>
                ) : (
                  <span className="pending-contact">
                    <span>LinkedIn</span>
                    <span>Profile to be added</span>
                  </span>
                )}
                {profile.github ? (
                  <a
                    className="button button-outline"
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <Arrow direction="up-right" />
                  </a>
                ) : (
                  <span className="pending-contact">
                    <span>GitHub</span>
                    <span>Profile to be added</span>
                  </span>
                )}
                {profile.cv ? (
                  <a
                    className="button button-outline"
                    href={profile.cv}
                    download
                  >
                    Download CV <Arrow direction="down" />
                  </a>
                ) : (
                  <span className="pending-contact">
                    <span>CV</span>
                    <span>PDF to be added</span>
                  </span>
                )}
              </div>
            </div>
            <div className="contact-art" aria-hidden="true">
              <span className="contact-orb" />
              <GenerativeField variant="contact" />
            </div>
            <div className="contact-signoff">
              <span>DATA</span>
              <i />
              <span>INTELLIGENCE</span>
              <i />
              <span>CREATIVITY</span>
              <i />
              <span>IMPACT</span>
              <Arrow />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
