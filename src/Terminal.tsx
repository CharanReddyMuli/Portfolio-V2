import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { TerminalSquare } from "lucide-react";
import { email, profile, projects, skills } from "./content";
export function runCommand(raw: string): string {
  const command = raw.trim().toLowerCase();
  switch (command) {
    case "help":
      return "about     Meet the engineer\nskills    Explore my toolkit\nprojects  See selected work\ncontact   Get in touch\nclear     Clear the terminal";
    case "about":
    case "whoami":
      return `${profile.name}\n${profile.role}\n${profile.location}\n${profile.availability}`;
    case "skills":
      return skills
        .map(([title, items]) => `${title}\n  ${items}`)
        .join("\n\n");
    case "projects":
      return projects.map((p) => `${p.title}\n  ${p.summary}`).join("\n\n");
    case "contact":
      return `${email}\nGitHub: CharanReddyMuli\nLet’s build something useful.`;
    case "":
      return "";
    default:
      return `Command not found: ${raw.trim().slice(0, 80)}\nType help to see the available commands.`;
  }
}
type Entry = { command: string; output: string };
const commands = ["about", "skills", "projects", "contact", "help", "clear"];
export default function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([
    { command: "whoami", output: runCommand("whoami") },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const screen = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  function execute(command: string) {
    if (!command.trim()) return;
    if (command.trim().toLowerCase() === "clear") setEntries([]);
    else
      setEntries((previous) => [
        ...previous.slice(-19),
        { command, output: runCommand(command) },
      ]);
    setHistory((previous) => [...previous.slice(-49), command]);
    setHistoryIndex(-1);
    setInput("");
    requestAnimationFrame(() => {
      if (screen.current)
        screen.current.scrollTop = screen.current.scrollHeight;
    });
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    execute(input);
  }
  function keydown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const next =
        e.key === "ArrowUp"
          ? Math.min(historyIndex + 1, history.length - 1)
          : Math.max(-1, historyIndex - 1);
      setHistoryIndex(next);
      setInput(next < 0 ? "" : history[history.length - 1 - next] || "");
    }
    if (e.key === "Tab" && input.trim()) {
      const matches = commands.filter((c) => c.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        e.preventDefault();
        setInput(matches[0]);
      }
    }
  }
  return (
    <div className="hero-terminal">
      <div className="terminal-chrome">
        <span>
          <TerminalSquare />
          charan@portfolio
        </span>
        <span className="terminal-shell">interactive shell</span>
      </div>
      <div
        className="terminal-screen"
        ref={screen}
        role="region"
        aria-label="Terminal output"
        tabIndex={0}
      >
        <p className="terminal-welcome">
          A little about me, from the command line.
          <br />
          <span>Type help or try a command below.</span>
        </p>
        <div
          role="log"
          aria-label="Command results"
          aria-live="polite"
          aria-relevant="additions"
        >
          {entries.map((entry, i) => (
            <div className="terminal-entry" key={i}>
              <div className="terminal-command">
                <span>~ $</span> {entry.command}
              </div>
              <pre>{entry.output}</pre>
            </div>
          ))}
        </div>
      </div>
      <form className="terminal-input" onSubmit={submit}>
        <label htmlFor="terminal-command" aria-label="Terminal command">
          ~ $
        </label>
        <input
          ref={field}
          id="terminal-command"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={keydown}
          placeholder="Try ‘skills’…"
          maxLength={100}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        <button type="submit">Run</button>
      </form>
      <div className="terminal-shortcuts">
        <span>TRY</span>
        {["help", "skills", "projects", "clear"].map((command) => (
          <button key={command} onClick={() => execute(command)}>
            {command}
          </button>
        ))}
      </div>
      <div className="terminal-caption">
        <span>EXPLORE WITHOUT LEAVING THE PAGE</span>
        <span>NO REAL COMMANDS EXECUTED</span>
      </div>
    </div>
  );
}
