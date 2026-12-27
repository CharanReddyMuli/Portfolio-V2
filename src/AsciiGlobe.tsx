import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Simplified continent outlines, in longitude / latitude coordinates.
const continents = [
  [
    [-168, 70],
    [-140, 70],
    [-125, 55],
    [-125, 40],
    [-115, 30],
    [-100, 18],
    [-82, 9],
    [-77, 20],
    [-81, 26],
    [-65, 45],
    [-55, 52],
    [-80, 60],
    [-95, 75],
  ],
  [
    [-81, 12],
    [-65, 10],
    [-48, -2],
    [-35, -8],
    [-42, -23],
    [-55, -40],
    [-68, -55],
    [-76, -30],
  ],
  [
    [-17, 36],
    [10, 37],
    [34, 30],
    [44, 12],
    [51, 11],
    [42, -10],
    [30, -35],
    [17, -34],
    [10, -8],
    [-10, 5],
    [-17, 20],
  ],
  [
    [-10, 36],
    [-9, 44],
    [5, 50],
    [8, 58],
    [25, 71],
    [42, 68],
    [60, 75],
    [100, 77],
    [145, 60],
    [180, 65],
    [170, 50],
    [145, 44],
    [130, 30],
    [120, 20],
    [106, 5],
    [100, 15],
    [80, 8],
    [69, 25],
    [50, 30],
    [35, 42],
    [28, 36],
  ],
  [
    [113, -22],
    [130, -12],
    [141, -11],
    [154, -25],
    [146, -39],
    [130, -34],
    [115, -35],
  ],
  [
    [-53, 60],
    [-42, 60],
    [-20, 76],
    [-40, 84],
    [-60, 76],
  ],
  [
    [47, -13],
    [51, -16],
    [48, -26],
    [44, -25],
  ],
  [
    [130, 32],
    [142, 45],
    [146, 43],
    [138, 33],
  ],
];
function isLand(lon: number, lat: number) {
  return continents.some((polygon) => {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [x, y] = polygon[i],
        [px, py] = polygon[j];
      if (y > lat !== py > lat && lon < ((px - x) * (lat - y)) / (py - y) + x)
        inside = !inside;
    }
    return inside;
  });
}
const radians = Math.PI / 180;
function sphere(lon: number, lat: number) {
  return [
    Math.cos(lat * radians) * Math.sin(lon * radians),
    -Math.sin(lat * radians),
    Math.cos(lat * radians) * Math.cos(lon * radians),
  ];
}
const dots = Array.from({ length: 69 }, (_, row) => {
  const lat = -85 + row * 2.5;
  const count = Math.round(144 * Math.cos(lat * radians));
  return Array.from({ length: count }, (_, col) => {
    const lon = -180 + (col * 360) / count;
    return {
      point: sphere(lon, lat),
      land: isLand(lon, lat),
      char: ["+", ":", "*", "="][(row + col) % 4],
    };
  });
}).flat();
const cities = [
  [77.2, 28.6],
  [-0.1, 51.5],
  [-74, 40.7],
  [103.8, 1.3],
  [139.7, 35.7],
  [151.2, -33.9],
  [-122.4, 37.8],
].map(([lon, lat]) => sphere(lon, lat));
const routes = cities.slice(1).map((end) =>
  Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    const p = cities[0].map((v, axis) => v * (1 - t) + end[axis] * t);
    const length = Math.hypot(...p);
    return p.map((v) => (v / length) * (1 + Math.sin(t * Math.PI) * 0.23));
  }),
);

export default function AsciiGlobe({
  paused,
  reducedMotion,
}: {
  paused: boolean;
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(-0.95);
  const [localPause, setLocalPause] = useState(false);
  const stopped = paused || reducedMotion || localPause;
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let frame = 0,
      last = 0,
      phase = 0,
      visible = true;
    let width = 0,
      height = 0;
    const draw = (time: number) => {
      const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      if (!stopped) {
        rotation.current += delta * 0.13;
        phase += delta * 0.2;
      }
      ctx.clearRect(0, 0, width, height);
      const radius = width * 0.345,
        cx = width / 2,
        cy = height / 2;
      const color = getComputedStyle(canvas).getPropertyValue("--mint").trim();
      const project = (p: number[]) => {
        const x =
          p[0] * Math.cos(rotation.current) + p[2] * Math.sin(rotation.current);
        const z =
          -p[0] * Math.sin(rotation.current) +
          p[2] * Math.cos(rotation.current);
        const y = p[1] * Math.cos(0.16) - z * Math.sin(0.16);
        return {
          x: cx + x * radius,
          y: cy + y * radius,
          z: p[1] * Math.sin(0.16) + z * Math.cos(0.16),
        };
      };
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.7;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.27, radius * 0.3, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = `${Math.max(4, width / 78)}px "IBM Plex Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = color;
      dots.forEach((dot) => {
        const p = project(dot.point);
        if (p.z < 0) return;
        ctx.globalAlpha = dot.land ? 0.55 + p.z * 0.45 : 0.16 + p.z * 0.22;
        ctx.fillText(dot.land ? dot.char : ".", p.x, p.y);
      });
      ctx.shadowColor = color;
      routes.forEach((route, index) => {
        ctx.beginPath();
        let connected = false;
        route.forEach((point) => {
          const p = project(point);
          if (p.z < 0) {
            connected = false;
            return;
          }
          if (connected) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
          connected = true;
        });
        ctx.globalAlpha = 0.75;
        ctx.shadowBlur = 12;
        ctx.stroke();
        const pulse = project(
          route[Math.floor(((phase + index / 6) % 1) * 64)],
        );
        if (pulse.z > 0) {
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      cities.forEach((city, i) => {
        const p = project(city);
        if (p.z < 0.05) return;
        ctx.globalAlpha = 0.9;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === 0 ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === 0 ? 8 : 5, 0, Math.PI * 2);
        ctx.stroke();
        if (i === 0) {
          ctx.globalAlpha = 0.9;
          ctx.font = `9px "IBM Plex Mono", monospace`;
          ctx.textAlign = "left";
          ctx.fillText("IN / HOME", p.x + 13, p.y - 9);
        }
      });
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      if (!stopped && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    });
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    intersection.observe(canvas);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", restart);
    };
  }, [stopped]);
  return (
    <div className="ascii-globe">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Rotating three-dimensional ASCII Earth with glowing network routes connecting India to cities around the world."
      />
      <button
        className="globe-toggle"
        onClick={() => setLocalPause(!localPause)}
        disabled={paused || reducedMotion}
        aria-label={stopped ? "Resume globe rotation" : "Pause globe rotation"}
      >
        {stopped ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
