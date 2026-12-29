import { SectionLink } from "@/components/section-link";
import { profile, skillGroups } from "@/content/portfolio";
import { PortraitStudy } from "@/components/art/portrait-study";
import { Arrow, Geometry, Spark } from "@/components/ui/icon";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About me",
  profile.introduction,
);

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section
        id="about"
        className="about-section"
        aria-labelledby="about-heading"
      >
        <div className="container">
          <div className="section-kicker">
            <h1>
              About <em>me.</em>
            </h1>
            <span className="eyebrow">
              <span className="section-number">01</span> THE PERSON BEHIND THE
              WORK
            </span>
          </div>
          <div className="about-grid">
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
              <SectionLink className="text-link" href="#skills">
                Explore my toolkit <Arrow direction="up-right" />
              </SectionLink>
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
        id="skills"
        tabIndex={-1}
        className="skills-section"
        aria-labelledby="skills-heading"
      >
        <div className="container skills-layout">
          <div className="skills-intro" data-reveal>
            <p className="eyebrow">
              <span className="section-number">02</span> THE TECHNICAL SIDE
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
    </main>
  );
}
