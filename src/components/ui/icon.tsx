type Props = {
  className?: string;
  direction?: "right" | "up-right" | "up" | "down" | "left";
};

export function Arrow({ className = "", direction = "right" }: Props) {
  const rotations = { right: 0, "up-right": -45, up: -90, down: 90, left: 180 };
  return (
    <svg
      className={`arrow ${className}`}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotations[direction]}deg)` }}
    >
      <path
        d="M4 12h15M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeIcon({ sun = false }: { sun?: boolean }) {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {sun ? (
        <>
          <circle cx="14" cy="14" r="5" />
          <path d="M14 2v3m0 18v3M2 14h3m18 0h3M5.5 5.5l2.1 2.1m12.8 12.8 2.1 2.1m-17 0 2.1-2.1" />
        </>
      ) : (
        <path
          d="M11 3.8A10.4 10.4 0 1 0 24.2 17 10.5 10.5 0 0 1 11 3.8Z"
          strokeLinejoin="round"
        />
      )}
      <circle cx="21.5" cy="6.5" r="1.9" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 0v40M0 20h40M6 6l28 28M6 34 34 6"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function Geometry({
  kind,
}: {
  kind: "mathematics" | "technology" | "creativity" | "impact";
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="geometry-icon"
    >
      {kind === "mathematics" && (
        <g stroke="currentColor" strokeWidth=".8">
          <path d="m32 4 25 14v28L32 60 7 46V18L32 4Zm0 0v56M7 18l50 28M7 46l50-28M7 18h50L32 60 7 18Zm0 28h50L32 4 7 46Z" />
          <circle cx="32" cy="32" r="16" />
        </g>
      )}
      {kind === "technology" && (
        <g stroke="currentColor" strokeWidth=".9">
          <path d="m32 5 24 14v27L32 59 8 46V19L32 5Zm0 13 13 8v14l-13 8-13-8V26l13-8ZM8 19l24 13 24-13M8 46l24-14 24 14M32 5v27m0 0v27" />
          {[
            [32, 5],
            [56, 19],
            [56, 46],
            [32, 59],
            [8, 46],
            [8, 19],
            [32, 32],
          ].map(([x, y]) => (
            <circle
              key={`${x}${y}`}
              cx={x}
              cy={y}
              r="2.5"
              fill="var(--background)"
            />
          ))}
        </g>
      )}
      {kind === "creativity" && (
        <g stroke="currentColor" strokeWidth=".9">
          <ellipse
            cx="32"
            cy="32"
            rx="13"
            ry="27"
            transform="rotate(45 32 32)"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="13"
            ry="27"
            transform="rotate(-45 32 32)"
          />
          <circle cx="32" cy="32" r="18" />
          <path d="m13 51 38-38M9 13l5 2-1-5m37 44-1-6 6 1" />
          <circle cx="32" cy="32" r="3" />
        </g>
      )}
      {kind === "impact" && (
        <g stroke="currentColor" strokeWidth=".9">
          <path d="m32 4 23 15v27L32 60 9 46V19L32 4Zm0 0v56M9 19l23 14 23-14M9 46l23-13 23 13M20 12v27l23 14M44 12v27L21 53" />
          <circle cx="32" cy="33" r="5" fill="var(--background)" />
        </g>
      )}
    </svg>
  );
}
