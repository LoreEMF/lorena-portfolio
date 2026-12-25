import { VisionScene } from "./vision-scene";

export function ProjectVisual({
  visual,
}: {
  visual: "visionops" | "geometry";
}) {
  if (visual === "visionops") return <VisionScene />;
  return (
    <div className="vision-scene">
      <svg
        viewBox="0 0 800 490"
        fill="none"
        role="img"
        aria-label="Abstract geometric placeholder. Project visual to be added."
      >
        <g stroke="#C4A7FF" strokeWidth=".6" opacity=".45">
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse
              key={i}
              cx="400"
              cy="245"
              rx={75 + i * 5}
              ry="160"
              transform={`rotate(${i * 7.5} 400 245)`}
            />
          ))}
        </g>
      </svg>
      <span className="scene-disclaimer">Project visual to be added</span>
    </div>
  );
}
