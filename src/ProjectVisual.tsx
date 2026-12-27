import { useState } from "react";
import type { Project } from "./content";
import {
  Cloud,
  Database,
  GitBranch,
  Check,
  Terminal,
  Waves,
  Box,
  LockKeyhole,
} from "lucide-react";
export default function ProjectVisual({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (project.image && !failed)
    return (
      <img
        className="project-detail-image"
        src={project.image}
        alt={project.imageAlt || `${project.title} project preview`}
        onError={() => setFailed(true)}
      />
    );
  if (!project.visual) return null;
  return <BuiltInVisual visual={project.visual} />;
}
function BuiltInVisual({ visual }: { visual: Project["visual"] }) {
  if (visual === "aqua")
    return (
      <div className="project-art aqua" aria-hidden="true">
        <div className="mini-app">
          <div className="mini-top">
            <span>
              <Waves />
              AquaTrace
            </span>
            <span>Water quality overview</span>
          </div>
          <div className="mini-body">
            <div className="mini-sidebar">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="mini-content">
              <div className="mini-stats">
                <span>
                  pH level<b>7.2</b>
                </span>
                <span>
                  Temperature<b>24.6°</b>
                </span>
                <span>
                  Quality<b>Good</b>
                </span>
              </div>
              <div className="mini-chart">
                <span>Sensor readings</span>
                <svg viewBox="0 0 400 80">
                  <path
                    d="M0 65 Q20 50 40 58 T80 38 T120 45 T160 20 T200 33 T240 15 T280 27 T320 10 T360 22 T400 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <span className="art-caption">
          CONCEPT VIEW · MULTI-TENANT IoT DASHBOARD
        </span>
      </div>
    );
  if (visual === "sync")
    return (
      <div className="project-art sync" aria-hidden="true">
        <div className="pipeline">
          <div>
            <span className="pipeline-icon">{"</>"}</span>
            <small>LeetCode</small>
          </div>
          <i />
          <div>
            <span className="pipeline-icon">
              <GitBranch />
            </span>
            <small>Sync workflow</small>
          </div>
          <i />
          <div>
            <span className="pipeline-icon">
              <Check />
            </span>
            <small>GitHub</small>
          </div>
        </div>
        <div className="code-line">
          <span>✓</span> accepted solution <b>→</b> committed & documented
        </div>
        <span className="art-caption">
          AUTOMATE THE REPETITION. KEEP THE PROGRESS.
        </span>
      </div>
    );
  if (visual === "infrastructure")
    return (
      <div className="project-art infrastructure" aria-hidden="true">
        <div className="infra-diagram">
          <span>
            <LockKeyhole />
            Private network
          </span>
          <i />
          <span>
            <Cloud />
            AWS EC2
          </span>
          <div className="infra-services">
            <span>
              <Box />
              Docker
            </span>
            <span>
              <Database />
              PostgreSQL
            </span>
            <span>
              <Terminal />
              Linux
            </span>
          </div>
        </div>
        <span className="art-caption">A SMALL LAB. REAL INFRASTRUCTURE.</span>
      </div>
    );
  return (
    <div className="project-art audit" aria-hidden="true">
      <div className="terminal-window">
        <div className="terminal-bar">
          <i />
          <i />
          <i />
          <span>system-audit.sh</span>
        </div>
        <p>
          <b>$</b> ./audit.sh --report
        </p>
        <p>
          <em>✓</em> System identity
        </p>
        <p>
          <em>✓</em> Packages & permissions
        </p>
        <p>
          <em>✓</em> Disk usage & recent logs
        </p>
        <p className="terminal-last">
          Report ready<span>▌</span>
        </p>
      </div>
      <span className="art-caption">VISIBILITY STARTS WITH THE BASICS.</span>
    </div>
  );
}
