"use client";

import { useEffect, useRef, useState } from "react";

function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  const color = (name: string) => styles.getPropertyValue(name).trim();
  return {
    accent: color("--accent"),
    blue: color("--blue"),
    coral: color("--coral"),
    lavender: color("--lavender"),
    highlight: color("--text"),
  };
}

function translucent(color: string, alpha: number) {
  return `rgb(from ${color} r g b / ${alpha})`;
}

/** A projected parametric knot: real geometry, no video or raster animation. */
export function GenerativeField({
  variant = "hero",
}: {
  variant?: "hero" | "contact";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = timeRef.current;
    let lastFrame = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    const isContact = variant === "contact";
    let palette = readPalette();
    let lines: CanvasGradient[] = [];

    // The gradients only depend on the palette and the size, not the pose.
    const prepareLines = () => {
      const count = width < 500 ? 54 : 88;
      lines = Array.from({ length: count }, (_, line) => {
        const gradient = context.createLinearGradient(
          width * 0.2,
          height * 0.8,
          width * 0.85,
          height * 0.2,
        );
        const alpha = isContact ? 0.39 : 0.32 + Math.sin(line * 0.13) * 0.13;
        gradient.addColorStop(0, translucent(palette.coral, alpha));
        gradient.addColorStop(0.32, translucent(palette.accent, alpha + 0.12));
        gradient.addColorStop(0.57, translucent(palette.lavender, alpha));
        gradient.addColorStop(1, translucent(palette.blue, alpha + 0.1));
        return gradient;
      });
    };

    const draw = () => {
      // Clear every backing pixel, including a rounded edge at fractional DPR.
      context.save();
      context.resetTransform();
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.restore();
      const scale = Math.min(width / 7.2, height / 6.6);
      const centerX = width * 0.51;
      const centerY = height * 0.49;
      const angleY = -0.55 + Math.sin(time * 0.14) * 0.19 + smoothX * 0.13;
      const angleX = 0.46 + Math.cos(time * 0.12) * 0.11 + smoothY * 0.13;
      const angleZ = -0.43 + Math.sin(time * 0.1) * 0.07;
      const project = (t: number, offset: number) => {
        const twist = offset * 0.66;
        const pulse = 1 + Math.sin(t * 3 + time * 0.3) * 0.025;
        const x =
          (Math.sin(t) + 2 * Math.sin(2 * t)) * pulse +
          Math.cos(3 * t + twist) * offset * 0.58;
        const y =
          (Math.cos(t) - 2 * Math.cos(2 * t)) * pulse +
          Math.sin(3 * t + twist) * offset * 0.58;
        const z = -Math.sin(3 * t) * 1.32 + Math.cos(2 * t) * offset * 0.75;
        const rx = x * Math.cos(angleY) + z * Math.sin(angleY);
        const rz = -x * Math.sin(angleY) + z * Math.cos(angleY);
        const ry = y * Math.cos(angleX) - rz * Math.sin(angleX);
        const depth = y * Math.sin(angleX) + rz * Math.cos(angleX);
        const perspective = 7.7 / (7.7 + depth * 0.3);
        return {
          x:
            centerX +
            (rx * Math.cos(angleZ) - ry * Math.sin(angleZ)) *
              scale *
              perspective,
          y:
            centerY +
            (rx * Math.sin(angleZ) + ry * Math.cos(angleZ)) *
              scale *
              perspective,
        };
      };

      if (!isContact) {
        const glow = context.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          scale * 2.8,
        );
        glow.addColorStop(0, translucent(palette.accent, 0.1));
        glow.addColorStop(0.4, translucent(palette.lavender, 0.035));
        glow.addColorStop(1, "transparent");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      const steps = width < 500 ? 130 : 180;
      for (let line = 0; line < lines.length; line++) {
        const offset = (line / (lines.length - 1) - 0.5) * 1.75;
        context.strokeStyle = lines[line];
        context.lineWidth = isContact ? 0.6 : 0.65;
        context.beginPath();
        for (let step = 0; step <= steps; step++) {
          const t = (step / steps) * Math.PI * 2;
          const p = project(t, offset);
          if (!step) context.moveTo(p.x, p.y);
          else context.lineTo(p.x, p.y);
        }
        context.stroke();
      }

      if (!isContact) {
        for (let i = 0; i < 90; i++) {
          const t = (i * 2.39996 + time * 0.025) % (Math.PI * 2);
          const offset = Math.sin(i * 13.37) * 1.7;
          const p = project(t, offset);
          const alpha = 0.16 + (Math.sin(i * 7 + time * 0.45) + 1) * 0.2;
          context.globalAlpha = alpha;
          context.fillStyle = i % 3 === 0 ? palette.coral : palette.lavender;
          context.beginPath();
          context.arc(p.x, p.y, i % 11 === 0 ? 1.7 : 0.8, 0, Math.PI * 2);
          context.fill();
        }
        context.globalAlpha = 1;
        const point = project(1.1, 0.3);
        const light = context.createRadialGradient(
          point.x,
          point.y,
          0,
          point.x,
          point.y,
          20,
        );
        light.addColorStop(0, translucent(palette.highlight, 0.7));
        light.addColorStop(0.12, translucent(palette.coral, 0.3));
        light.addColorStop(1, "transparent");
        context.fillStyle = light;
        context.fillRect(point.x - 20, point.y - 20, 40, 40);
      }
    };

    const animate = (timestamp: number) => {
      if (timestamp - lastFrame >= 1000 / 30) {
        time += Math.min((timestamp - (lastFrame || timestamp)) / 1000, 0.05);
        timeRef.current = time;
        lastFrame = timestamp;
        smoothX += (pointerX - smoothX) * 0.035;
        smoothY += (pointerY - smoothY) * 0.035;
        draw();
      }
      frame = requestAnimationFrame(animate);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      if (width && height) draw();
      if (
        visible &&
        !document.hidden &&
        !paused &&
        !media.matches &&
        !isContact
      )
        frame = requestAnimationFrame(animate);
    };
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      prepareLines();
      sync();
    });
    const theme = new MutationObserver(() => {
      palette = readPalette();
      if (!width || !height) return;
      prepareLines();
      draw();
    });
    theme.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || media.matches) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
    };
    const onLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    canvas.addEventListener("pointermove", onPointer, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    resize.observe(canvas);
    intersection.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, [paused, variant]);

  return (
    <div className={`generative-field generative-field-${variant}`}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {variant === "hero" && (
        <>
          <span className="art-label art-label-top">
            <i /> A STUDY IN CONNECTION
          </span>
          <span className="art-label art-label-left">DATA</span>
          <span className="art-label art-label-right">POSSIBILITY</span>
          <div className="art-caption">
            <span>
              ORDER MEETS
              <br />
              IMAGINATION.
            </span>
            <span className="art-coordinates">x(t), y(t), z(t)</span>
          </div>
          <button
            className="motion-toggle"
            type="button"
            onClick={() => setPaused(!paused)}
            aria-pressed={reducedMotion ? undefined : paused}
            disabled={reducedMotion}
            aria-describedby={reducedMotion ? "motion-preference" : undefined}
          >
            <span aria-hidden="true">
              {paused || reducedMotion ? "▷" : "Ⅱ"}
            </span>
            {reducedMotion
              ? "Static artwork"
              : paused
                ? "Resume motion"
                : "Pause motion"}
          </button>
          {reducedMotion && (
            <span id="motion-preference" className="sr-only">
              Animation disabled by reduced motion preference
            </span>
          )}
        </>
      )}
    </div>
  );
}
