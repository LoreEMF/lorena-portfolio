import { profile } from "@/content/portfolio";
import { Arrow } from "@/components/ui/icon";
import { displayName, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  `Get in touch with ${displayName} about opportunities in data and AI.`,
);

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className="contact-page">
      <div className="container contact-inner">
        <span className="eyebrow text-pink">{displayName.toUpperCase()}</span>
        <div className="contact-copy">
          <h1>
            Contact <em>me.</em>
          </h1>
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
              <a className="button button-outline" href={profile.cv} download>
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
      </div>
    </main>
  );
}
