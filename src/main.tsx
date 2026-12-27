import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Github,
  Menu,
  X,
  FileText,
  Copy,
  Check,
  Download,
  Plus,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import { projects, git, email, linked, profile, notes } from "./content";
import Activity from "./Activity";
import AsciiGlobe from "./AsciiGlobe";
import Skills from "./Skills";
import Ambience from "./Ambience";
import Appearance from "./Appearance";
import ProjectVisual from "./ProjectVisual";
import { usePreferences } from "./preferences";
const links = [
  ["Projects", "projects"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Activity", "activity"],
  ["Notes", "writing"],
];
function App() {
  const { preferences, setPreferences, reducedMotion } = usePreferences();
  const [menu, open] = useState(false),
    [active, setActive] = useState(""),
    [selected, select] = useState(0),
    [more, expand] = useState(false),
    [copied, copy] = useState(false),
    [filter, setFilter] = useState("All work");
  const modal = useRef<HTMLDialogElement>(null),
    copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const p = projects[selected];
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main > section")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      clearTimeout(copyTimer.current);
    };
  }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copy(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => copy(false), 2500);
    } catch {
      window.prompt("Copy email", email);
    }
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap header-inner">
          <a
            className="logo"
            href="#home"
            onClick={() => open(false)}
            aria-label="Charan home"
          >
            <span className="logo-mark">
              c<span>.</span>
            </span>
            <span>
              charanreddymuli<span className="logo-dot">.vercel.app</span>
            </span>
          </a>
          <nav className={menu ? "opened" : ""} aria-label="Main navigation">
            {links.map(([name, id]) => (
              <a
                key={id}
                aria-current={active === id ? "location" : undefined}
                href={"#" + id}
                onClick={() => open(false)}
              >
                {name}
              </a>
            ))}
            <a
              className="nav-contact"
              href="#contact"
              onClick={() => open(false)}
            >
              Let’s talk
            </a>
          </nav>
          <div className="header-actions">
            <Appearance
              preferences={preferences}
              onChange={setPreferences}
              reducedMotion={reducedMotion}
            />
            <button
              className="mobile icon-button"
              aria-label="Toggle navigation"
              aria-expanded={menu}
              onClick={() => open(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section id="home">
          <Ambience preferences={preferences} reducedMotion={reducedMotion} />
          <div className="wrap hero">
            <div className="hero-top">
              <span className="hero-location">
                <MapPin />
                {profile.location}
              </span>
            </div>
            <div className="hero-main">
              <div className="intro">
                <div className="eyebrow intro-label">
                  HELLO, I’M {profile.name.toUpperCase()}
                </div>
                <h1>
                  {profile.headline[0]}
                  <br />
                  <span>{profile.headline[1]}</span>
                </h1>
                <div className="hero-description">
                  <p>{profile.intro}</p>
                  <div className="hero-buttons">
                    <a className="primary" href="#projects">
                      Explore my work <Plus />
                    </a>
                    <a
                      className="text-link"
                      href={profile.resume}
                      target="_blank"
                      rel="noopener"
                    >
                      Résumé <Download />
                    </a>
                  </div>
                </div>
              </div>
              <AsciiGlobe
                paused={preferences.paused}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        </section>
        <section id="projects">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">IDEAS INTO IMPLEMENTATION</span>
                <h2>
                  A few things I’ve built<span>.</span>
                </h2>
              </div>
              <a className="text-link" href={git + "?tab=repositories"}>
                All repositories <Github />
              </a>
            </div>
            <div className="project-toolbar">
              <p>Practical problems. Thoughtful solutions.</p>
              <div className="filters" aria-label="Filter projects">
                {[
                  "All work",
                  ...new Set(projects.map((project) => project.tag)),
                ].map((t) => (
                  <button
                    key={t}
                    aria-pressed={filter === t}
                    onClick={() => setFilter(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="project-grid">
              {projects.map(
                (item, i) =>
                  (filter === "All work" || item.tag === filter) && (
                    <button
                      key={item.title}
                      className="project"
                      onClick={() => {
                        select(i);
                        modal.current?.showModal();
                      }}
                      aria-label={"Read " + item.title + " case study"}
                    >
                      <div className="project-copy">
                        <div className="project-label">
                          <span className="eyebrow">{item.tag}</span>
                          <span className="project-open">
                            <Plus />
                          </span>
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.summary}</p>
                        <div className="tags">
                          {item.stack.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </button>
                  ),
              )}
            </div>
          </div>
        </section>
        <section id="about">
          <div className="wrap about-introduction">
            <div>
              <span className="eyebrow">A LITTLE ABOUT ME</span>
              <h2>
                Build. Break.
                <br />
                Understand<span>.</span>
              </h2>
              <p>{profile.about}</p>
              <p>{profile.approach}</p>
              <a
                className="text-link"
                href={profile.resume}
                target="_blank"
                rel="noopener"
              >
                A little more about me <FileText />
              </a>
            </div>
          </div>
        </section>
        <Skills paused={preferences.paused} reducedMotion={reducedMotion} />
        <Activity />
        <section id="writing">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">LEARN. BUILD. WRITE IT DOWN.</span>
                <h2>
                  Notes from the journey<span>.</span>
                </h2>
              </div>
              <button
                className="text-link"
                aria-expanded={more}
                onClick={() => expand(!more)}
              >
                {more ? "Show fewer notes" : `All ${notes.length} notes`}
                <Plus style={{ rotate: more ? "45deg" : "0deg" }} />
              </button>
            </div>
            <div className="notes-grid">
              {notes.slice(0, more ? notes.length : 3).map((note) => (
                <a
                  key={note.id}
                  className="note"
                  href={"./notes/notes.html?article=" + note.id + ".html"}
                >
                  <span className="eyebrow">{note.tag}</span>
                  <h3>{note.title}</h3>
                  <p>{note.description}</p>
                  <span className="note-read">
                    Read the note <FileText />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="contact-finale">
          <div className="wrap contact-inner">
            <span className="eyebrow contact-kicker">
              <i /> GET IN TOUCH
            </span>
            <h2>
              Let’s build something
              <br />
              <span>secure.</span>
            </h2>
            <p>
              Cloud, automation, and security—that’s where my curiosity lives.
              <br />
              Have a project, a collaboration, or an interesting problem? Let’s
              talk.
            </p>
            <div
              className="contact-logo-links"
              aria-label="Contact and social profiles"
            >
              <a
                href={git}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                title="GitHub"
              >
                <img
                  className="contact-github-logo"
                  src="./assets/tech/github.svg"
                  alt=""
                />
                <span>GitHub</span>
              </a>
              <a
                href={linked}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                title="LinkedIn"
              >
                <img src="./assets/tech/linkedin.svg" alt="" />
                <span>LinkedIn</span>
              </a>
              <a
                href={"mailto:" + email}
                aria-label="Send me an email"
                title="Email"
              >
                <img src="./assets/tech/gmail.svg" alt="" />
                <span>Email</span>
              </a>
              <a
                href="https://leetcode.com/u/CharanReddyMuli/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LeetCode profile"
                title="LeetCode"
              >
                <img src="./assets/tech/leetcode.svg" alt="" />
                <span>LeetCode</span>
              </a>
            </div>
            <a className="contact-email-cta" href={"mailto:" + email}>
              Send an Email <span aria-hidden="true">→</span>
            </a>
            <button className="copy-email contact-copy" onClick={copyEmail}>
              {copied ? <Check /> : <Copy />}
              <span>{copied ? "Email copied!" : email}</span>
            </button>
            <span className="sr-only" role="status">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer-inner">
          <a className="logo" href="#home">
            charanreddymuli<span className="logo-dot">.vercel.app</span>
          </a>
          <span>Built with intention. Always evolving.</span>
          <div>
            <a href={git}>GitHub</a>
            <a href={linked}>LinkedIn</a>
            <a href="#home">Back to top</a>
          </div>
          <span>
            © {new Date().getFullYear()} {profile.shortName}
          </span>
        </div>
      </footer>
      <dialog
        ref={modal}
        className="case-dialog"
        aria-labelledby="case-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div className="dialog-body">
          <div className="dialog-heading">
            <span className="eyebrow">{p.tag} / CASE STUDY</span>
            <button
              className="icon-button"
              aria-label="Close case study"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <ProjectVisual key={p.title + p.image} project={p} />
          <h2 id="case-title">{p.title}</h2>
          <p className="case-summary">{p.summary}</p>
          <h3>What I built</h3>
          <p>{p.detail}</p>
          <div className="case-flow">
            {p.flow.map((s, i) => (
              <span key={s}>
                {i > 0 && <b>·</b>}
                {s}
              </span>
            ))}
          </div>
          <h3>What I learned</h3>
          <p>{p.lesson}</p>
          <div className="tags">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {p.repo ? (
            <a
              className="primary"
              href={git + "/" + p.repo}
              target="_blank"
              rel="noopener"
            >
              Explore repository <ExternalLink />
            </a>
          ) : (
            <p className="private-note">
              Personal lab · infrastructure is private.
            </p>
          )}
        </div>
      </dialog>
      <Analytics />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
