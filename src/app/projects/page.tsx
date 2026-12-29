import { ProjectList } from "@/components/project-list";
import { Spark } from "@/components/ui/icon";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/projects",
  "Projects",
  "Explore my projects, the technologies behind them and their current scope.",
);

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="projects-section">
      <div className="container">
        <div className="section-kicker">
          <span className="eyebrow">IDEAS INTO PRACTICE</span>
          <Spark />
        </div>
        <div className="section-heading">
          <h1>
            Projects<span className="pink-period">.</span>
          </h1>
          <p>
            Technical exploration, thoughtful decisions,
            <br className="desktop-only" /> and a real-world starting point.
          </p>
        </div>
        <ProjectList heading="h2" />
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
    </main>
  );
}
