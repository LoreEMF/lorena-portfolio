import Image from "next/image";
import { profile } from "@/content/portfolio";

export function PortraitStudy() {
  return (
    <figure className="portrait-study">
      {profile.portrait ? (
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes="(max-width: 700px) 90vw, 40vw"
          className="portrait-image"
        />
      ) : (
        <>
          <div className="portrait-grid" />
          <div className="portrait-orb" />
          <svg
            className="portrait-geometry"
            viewBox="0 0 500 550"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="var(--text)" strokeWidth=".6" opacity=".56">
              {Array.from({ length: 18 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="248"
                  cy="280"
                  rx={105 + i * 3}
                  ry={172 - i * 4}
                  transform={`rotate(${i * 9} 248 280)`}
                />
              ))}
              <path
                d="M30 65h67v67M470 470h-67v-67M20 510l80-80 70 30 70-110 140 60 100-90M85 0v550M415 0v550M0 100h500M0 450h500"
                strokeDasharray="2 5"
              />
            </g>
            <g fill="var(--accent)">
              <circle cx="100" cy="430" r="3" />
              <circle cx="240" cy="350" r="3" />
              <circle cx="380" cy="410" r="3" />
            </g>
            <path
              d="M50 85c45 0 45-40 85-40m-9-3 10 2-4 9"
              stroke="var(--text)"
            />
          </svg>
          <span className="portrait-initial" aria-hidden="true">
            L
          </span>
          <span className="portrait-note">THE PERSON BEHIND THE PATTERNS</span>
          <figcaption className="portrait-placeholder">
            <span className="small-cross">+</span> Personal portrait to be added
          </figcaption>
        </>
      )}
    </figure>
  );
}
