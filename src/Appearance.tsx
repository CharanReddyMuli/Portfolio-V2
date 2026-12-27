import { useRef } from "react";
import {
  SlidersHorizontal,
  X,
  Check,
  Pause,
  Play,
  RotateCcw,
  Flower2,
  Sparkles,
  Snowflake,
  CircleOff,
} from "lucide-react";
import { defaults, themes, effects, type Preferences } from "./preferences";
const names = {
  paper: "Paper",
  midnight: "Midnight",
  forest: "Forest",
  rose: "Rose",
  blossoms: "Blossoms",
  fireflies: "Fireflies",
  snow: "Snow",
  none: "None",
};
export default function Appearance({
  preferences: p,
  onChange,
  reducedMotion,
}: {
  preferences: Preferences;
  onChange: (p: Preferences) => void;
  reducedMotion: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="appearance-button"
        onClick={() => dialog.current?.showModal()}
      >
        <SlidersHorizontal />
        <span>Appearance</span>
      </button>
      <dialog
        className="appearance-dialog"
        ref={dialog}
        aria-labelledby="appearance-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-body">
          <div className="dialog-heading">
            <div>
              <span className="eyebrow">MAKE YOURSELF AT HOME</span>
              <h2 id="appearance-title">Make it your workspace.</h2>
            </div>
            <button
              className="icon-button"
              aria-label="Close appearance settings"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <p>Choose a theme and adjust the background motion.</p>
          <fieldset>
            <legend>Color theme</legend>
            <div className="theme-options">
              {themes.map((t) => (
                <button
                  key={t}
                  aria-pressed={p.theme === t}
                  onClick={() => onChange({ ...p, theme: t })}
                >
                  <span className={"swatch " + t}>
                    {p.theme === t && <Check />}
                  </span>
                  {names[t]}
                  {t === defaults.theme && <small>Default</small>}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Atmosphere</legend>
            <div className="effect-options">
              {effects.map((effect, i) => {
                const Icon = [Flower2, Sparkles, Snowflake, CircleOff][i];
                return (
                  <button
                    key={effect}
                    aria-pressed={p.effect === effect}
                    onClick={() => onChange({ ...p, effect })}
                  >
                    <Icon />
                    {names[effect]}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="sliders">
            {(
              [
                ["speed", "Speed", 0.25, 2, 0.05, p.speed.toFixed(2) + "×"],
                ["density", "Amount", 8, 60, 1, p.density + " particles"],
                [
                  "wind",
                  "Drift",
                  -2,
                  2,
                  0.1,
                  p.wind < 0 ? "Left" : p.wind > 0 ? "Right" : "Still",
                ],
              ] as const
            ).map(([key, label, min, max, step, value]) => (
              <label key={key}>
                {label}
                <output>{value}</output>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={p[key]}
                  disabled={p.effect === "none" || reducedMotion}
                  onChange={(e) =>
                    onChange({ ...p, [key]: Number(e.target.value) })
                  }
                />
              </label>
            ))}
          </div>
          {reducedMotion && (
            <p className="motion-notice">
              Your device prefers reduced motion. Animations are disabled.
            </p>
          )}
          <div className="settings-footer">
            <button
              className="secondary"
              aria-pressed={p.paused}
              onClick={() => onChange({ ...p, paused: !p.paused })}
            >
              {p.paused ? <Play /> : <Pause />}
              {p.paused ? "Resume motion" : "Pause motion"}
            </button>
            <button onClick={() => onChange({ ...defaults })}>
              <RotateCcw />
              Reset
            </button>
          </div>
          <p className="settings-note">
            Saved on this device. No account needed.
          </p>
        </div>
      </dialog>
    </>
  );
}
