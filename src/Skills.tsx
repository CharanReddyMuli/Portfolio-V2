import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Code2,
  RotateCcw,
  Pause,
  Play,
  Move,
  Database,
  Cloud,
  ShieldCheck,
  Network,
  KeyRound,
  Globe,
  Workflow,
  TerminalSquare,
  Boxes,
} from "lucide-react";
import { skills } from "./content";
import { skillNodes, skillLogos, skillBridges } from "./skillMap";

// Prefer the predictable filename; keep existing logo filenames as fallbacks.
function SkillLogo({ name, fallback }: { name: string; fallback: ReactNode }) {
  const [attempt, setAttempt] = useState(0);
  const filename = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const candidates = [...new Set([filename, skillLogos[name]].filter(Boolean))];
  if (attempt >= candidates.length) return <>{fallback}</>;
  return (
    <img
      src={`./assets/tech/${candidates[attempt]}.svg`}
      alt=""
      width="34"
      height="34"
      draggable={false}
      onError={() => setAttempt((value) => value + 1)}
    />
  );
}

const categoryIcons = [
  Code2,
  Boxes,
  Cloud,
  Database,
  TerminalSquare,
  ShieldCheck,
  Network,
  KeyRound,
  Globe,
  Workflow,
];
const edges = skillNodes.flatMap((node, index) =>
  index && node.category === skillNodes[index - 1].category
    ? [[index - 1, index]]
    : [],
);
skillBridges.forEach(([a, b]) => {
  const from = skillNodes.findIndex((n) => n.name === a),
    to = skillNodes.findIndex((n) => n.name === b);
  if (from >= 0 && to >= 0) edges.push([from, to]);
});
type Point = { x: number; y: number };
export default function Skills({
  paused,
  reducedMotion,
}: {
  paused: boolean;
  reducedMotion: boolean;
}) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState("Docker");
  const [localPause, setLocalPause] = useState(false);
  const [width, setWidth] = useState(1100);
  const board = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const offsets = useRef<Record<number, Point>>({});
  const dragging = useRef<{
    index: number;
    x: number;
    y: number;
    start: Point;
  } | null>(null);
  const columns = Math.max(2, Math.min(5, Math.floor(width / 210)));
  const height = Math.ceil(skillNodes.length / columns) * 164 + 100;
  const stopped = paused || reducedMotion || localPause;
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
      offsets.current = {};
    });
    if (board.current) observer.observe(board.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let frame = 0,
      phase = 0,
      last = 0;
    const draw = (time: number) => {
      if (!stopped && !document.hidden)
        phase += last ? Math.min(time - last, 40) / 1000 : 0;
      last = time;
      const points = skillNodes.map((_, i) => {
        const row = Math.floor(i / columns),
          col = i % columns;
        const offset = offsets.current[i] || { x: 0, y: 0 };
        const x = Math.max(
          55,
          Math.min(
            width - 55,
            ((col + 0.5) * width) / columns +
              Math.sin(i * 2.3) * 10 +
              offset.x +
              Math.sin(phase * 0.45 + i) * 6,
          ),
        );
        const y = Math.max(
          48,
          Math.min(
            height - 48,
            95 +
              row * 164 +
              Math.cos(i * 1.8) * 14 +
              offset.y +
              Math.cos(phase * 0.4 + i) * 7,
          ),
        );
        if (nodes.current[i])
          nodes.current[i]!.style.transform =
            `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        return { x, y };
      });
      edges.forEach(([a, b], i) => {
        const line = lines.current[i];
        if (!line) return;
        line.setAttribute("x1", String(points[a].x));
        line.setAttribute("y1", String(points[a].y));
        line.setAttribute("x2", String(points[b].x));
        line.setAttribute("y2", String(points[b].y));
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [width, height, columns, stopped]);
  const active = skillNodes.find((n) => n.name === selected)!;
  return (
    <section id="skills" className="constellation-section">
      <div className="wrap">
        <div className="constellation-heading">
          <div>
            <span className="eyebrow">MY TECHNOLOGY CONSTELLATION</span>
            <h2>
              Everything connects<span>.</span>
            </h2>
            <p>
              A living map of the tools I build with. Grab a node and make it
              yours.
            </p>
          </div>
          <div className="constellation-controls">
            <button
              onClick={() => setLocalPause(!localPause)}
              disabled={paused || reducedMotion}
              aria-label={
                stopped ? "Resume floating skills" : "Pause floating skills"
              }
            >
              {stopped ? <Play /> : <Pause />}
            </button>
            <button
              onClick={() => {
                offsets.current = {};
                setFilter("All");
                setSelected("Docker");
              }}
              aria-label="Reset constellation"
            >
              <RotateCcw />
            </button>
          </div>
        </div>
        <div
          className="constellation-filters"
          role="group"
          aria-label="Highlight skill category"
        >
          {["All", ...skills.map(([name]) => name)].map((name) => (
            <button
              key={name}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="constellation-board" ref={board} style={{ height }}>
          <svg aria-hidden="true" width="100%" height="100%">
            {edges.map(([a, b], i) => (
              <line
                key={i}
                ref={(el) => {
                  lines.current[i] = el;
                }}
                className={
                  (skillNodes[a].name === selected ||
                  skillNodes[b].name === selected
                    ? "connected "
                    : "") +
                  (filter !== "All" &&
                  skillNodes[a].category !== filter &&
                  skillNodes[b].category !== filter
                    ? "dimmed"
                    : "")
                }
              />
            ))}
          </svg>
          {skillNodes.map((node, i) => {
            const NodeIcon =
              categoryIcons[
                skills.findIndex(([category]) => category === node.category)
              ] || Code2;
            return (
              <button
                key={node.name}
                ref={(el) => {
                  nodes.current[i] = el;
                }}
                className={
                  "constellation-node" +
                  (filter !== "All" && node.category !== filter ? " muted" : "")
                }
                aria-pressed={selected === node.name}
                aria-describedby="constellation-help"
                onClick={() => setSelected(node.name)}
                onPointerDown={(e) => {
                  if (e.button !== 0) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  dragging.current = {
                    index: i,
                    x: e.clientX,
                    y: e.clientY,
                    start: offsets.current[i] || { x: 0, y: 0 },
                  };
                  setSelected(node.name);
                }}
                onPointerMove={(e) => {
                  const d = dragging.current;
                  if (d?.index !== i) return;
                  offsets.current[i] = {
                    x: d.start.x + e.clientX - d.x,
                    y: d.start.y + e.clientY - d.y,
                  };
                }}
                onPointerUp={() => {
                  dragging.current = null;
                }}
                onPointerCancel={() => {
                  dragging.current = null;
                }}
                onLostPointerCapture={() => {
                  dragging.current = null;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    delete offsets.current[i];
                    return;
                  }
                  if (
                    ![
                      "ArrowUp",
                      "ArrowDown",
                      "ArrowLeft",
                      "ArrowRight",
                    ].includes(e.key)
                  )
                    return;
                  e.preventDefault();
                  const old = offsets.current[i] || { x: 0, y: 0 };
                  offsets.current[i] = {
                    x:
                      old.x +
                      (e.key === "ArrowRight"
                        ? 12
                        : e.key === "ArrowLeft"
                          ? -12
                          : 0),
                    y:
                      old.y +
                      (e.key === "ArrowDown"
                        ? 12
                        : e.key === "ArrowUp"
                          ? -12
                          : 0),
                  };
                }}
              >
                <SkillLogo name={node.name} fallback={<NodeIcon />} />
                <span>{node.name}</span>
              </button>
            );
          })}
        </div>
        <div className="constellation-bottom">
          <div aria-live="polite">
            <span className="eyebrow">{active.category}</span>
            <h3>{active.name}</h3>
            <p>
              {active.description ||
                `${active.name} is part of my ${active.category.toLowerCase()} toolkit.`}
            </p>
          </div>
          <p id="constellation-help">
            <Move /> Drag to rearrange. Click to explore.
            <br />
            Keyboard: arrow keys to move, Escape to return.
          </p>
        </div>
      </div>
    </section>
  );
}
