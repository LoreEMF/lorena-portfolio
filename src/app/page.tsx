import { SectionLink } from "@/components/section-link";
import Link from "next/link";
import { profile } from "@/content/portfolio";
import { ProjectList } from "@/components/project-list";
import { GenerativeField } from "@/components/art/generative-field";
import { displayName, getSiteUrl } from "@/lib/site";
import { Arrow, Spark } from "@/components/ui/icon";

export const metadata = getSiteUrl() ? { alternates: { canonical: "/" } } : {};

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section id="home" className="hero" aria-labelledby="hero-heading">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" /> {displayName.toUpperCase()} / DATA
              & AI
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
              <SectionLink
                className="button button-pink"
                href="#selected-projects"
              >
                View my work <Arrow direction="up-right" />
              </SectionLink>
              <Link className="button button-outline" href="/about">
                About me <Arrow />
              </Link>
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
            <SectionLink href="#selected-projects" className="scroll-link">
              Scroll to explore <Arrow direction="down" />
            </SectionLink>
          </div>
        </div>
      </section>

      <section
        id="selected-projects"
        tabIndex={-1}
        className="projects-section"
        aria-labelledby="projects-heading"
      >
        <div className="container">
          <div className="section-kicker">
            <span className="eyebrow">
              <span className="section-number">01</span> IDEAS INTO PRACTICE
            </span>
            <Spark />
          </div>
          <div className="section-heading" data-reveal>
            <h2 id="projects-heading">
              Selected <em>work.</em>
            </h2>

            <Link className="text-link" href="/projects">
              View projects <Arrow direction="up-right" />
            </Link>
          </div>
          <ProjectList heading="h3" />
        </div>
      </section>
      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="container contact-inner">
          <p className="eyebrow">
            <span className="section-number">02</span> GOOD THINGS START WITH A
            CONVERSATION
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

            <Link href="/contact" className="button button-pink">
              Contact me <Arrow direction="up-right" />
            </Link>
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
  );
}
