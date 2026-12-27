import { useEffect, useRef } from "react";
import type { Preferences } from "./preferences";
export default function Ambience({
  preferences: p,
  reducedMotion,
}: {
  preferences: Preferences;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || p.effect === "none" || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0,
      height = 0,
      frame = 0,
      last = 0;
    const particles = Array.from({ length: p.density }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 3 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
      rate: 0.4 + Math.random() * 0.8,
    }));
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    const draw = (time: number) => {
      const dt = Math.min((time - (last || time)) / 1000, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);
      const color = getComputedStyle(canvas).getPropertyValue("--petal").trim();
      particles.forEach((particle) => {
        if (!p.paused) {
          particle.phase += dt * p.speed * particle.rate;
          particle.y +=
            dt *
            p.speed *
            particle.rate *
            (p.effect === "fireflies" ? 0.006 : 0.035);
          particle.x +=
            dt * p.speed * (p.wind * 0.018 + Math.sin(particle.phase) * 0.008);
          if (particle.y > 1.04) particle.y = -0.04;
          if (particle.x > 1.04) particle.x = -0.04;
          if (particle.x < -0.04) particle.x = 1.04;
        }
        ctx.save();
        ctx.translate(particle.x * width, particle.y * height);
        ctx.rotate(particle.phase);
        ctx.globalAlpha =
          p.effect === "fireflies"
            ? 0.25 + 0.45 * Math.abs(Math.sin(particle.phase))
            : 0.5;
        ctx.fillStyle = color;
        ctx.beginPath();
        if (p.effect === "blossoms") {
          const s = particle.size;
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 1.8, -s, s * 1.2, s, 0, s * 0.5);
          ctx.bezierCurveTo(-s, s, -s, -s, 0, -s);
        } else {
          ctx.arc(0, 0, particle.size * 0.35, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      });
      if (!p.paused && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", resume);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [p, reducedMotion]);
  return <canvas className="ambience" ref={ref} aria-hidden="true" />;
}
