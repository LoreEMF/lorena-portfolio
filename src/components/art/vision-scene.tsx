/** Deliberately schematic: this is an illustration, never a claimed project result. */
export function VisionScene({
  className = "",
  decorative,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div className={`vision-scene ${className}`}>
      <svg
        viewBox="0 0 800 490"
        fill="none"
        role="img"
        aria-hidden={decorative}
        aria-labelledby="vision-scene-title"
      >
        <title id="vision-scene-title">
          Conceptual wireframe of an industrial environment with person
          detection outlines. Illustration, not VisionOps output.
        </title>
        <defs>
          <linearGradient
            id="warehouse-bg"
            x1="400"
            y1="0"
            x2="400"
            y2="490"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--scene-sky)" />
            <stop offset="1" stopColor="var(--background)" />
          </linearGradient>
          <radialGradient id="warehouse-light">
            <stop stopColor="var(--blue)" stopOpacity=".14" />
            <stop offset="1" stopColor="var(--blue)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path fill="url(#warehouse-bg)" d="M0 0h800v490H0z" />
        <ellipse
          cx="430"
          cy="180"
          rx="400"
          ry="300"
          fill="url(#warehouse-light)"
        />
        <g stroke="var(--blue)" strokeOpacity=".18" strokeWidth="1">
          <path d="M0 70 410 190 800 65M0 0l410 190L800 0M140 0l270 190L670 0M310 0l100 190L490 0M0 140l410 50 390-50M0 200h800M0 290l410-90 390 90M0 380l410-180 390 180M0 490l410-290L800 490M140 490l270-290 260 290M310 490l100-290 80 290M0 350h800M0 410h800M0 470h800" />
          <path
            d="M55 60v360M180 98v270M290 133v185M555 145v181M665 108v265M770 76v345"
            strokeWidth="3"
          />
          <path d="M35 180h175v210H35zM35 244h175M35 312h175M45 192h62v40H45zM117 192h74v40h-74zM45 257h82v42H45zM137 257h55v42h-55zM45 326h65v50H45zM122 326h72v50h-72zM600 160h180v215H600zM600 230h180M600 300h180M612 175h56v42h-56zM682 175h80v42h-80zM613 244h80v42h-80zM706 244h55v42h-55zM613 312h56v48h-56zM682 312h80v48h-80z" />
        </g>
        <g
          stroke="var(--text)"
          strokeOpacity=".66"
          fill="var(--text)"
          fillOpacity=".1"
        >
          <circle cx="348" cy="262" r="11" />
          <path d="m336 278-5 50 9 2 8-27 8 27 9-2-6-50Z" />
          <path d="m340 330-5 42m21-42 6 42" strokeWidth="6" />
          <circle cx="511" cy="239" r="9" />
          <path d="m501 253-5 43 8 2 7-24 6 24 8-2-5-43Z" />
          <path d="m504 298-4 33m17-33 5 33" strokeWidth="5" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1.3">
          <path
            d="M319 239h57v143h-57zM488 218h46v122h-46z"
            strokeOpacity=".95"
          />
          <path
            d="M319 255v-16h16m25 0h16v16m0 111v16h-16m-25 0h-16v-16M488 231v-13h13m20 0h13v13m0 96v13h-13m-20 0h-13v-13"
            strokeWidth="2.5"
          />
        </g>
        <path
          d="M402 45h38M420 26v38M270 100h25M283 88v25"
          stroke="var(--blue)"
          strokeOpacity=".5"
        />
        <g fill="var(--blue)" opacity=".55">
          <circle cx="79" cy="126" r="2" />
          <circle cx="565" cy="73" r="2" />
          <circle cx="708" cy="410" r="2" />
        </g>
      </svg>
      <span className="scene-corner scene-corner-tl" />
      <span className="scene-corner scene-corner-br" />
      <span className="scene-label">
        <span /> COMPUTER VISION / CONCEPT STUDY
      </span>
      <span className="scene-disclaimer">
        Illustration · not project output
      </span>
    </div>
  );
}
