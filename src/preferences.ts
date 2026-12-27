import { useEffect, useState } from "react";
export const themes = ["paper", "midnight", "forest", "rose"] as const;
export const effects = ["blossoms", "fireflies", "snow", "none"] as const;
export type Preferences = {
  theme: (typeof themes)[number];
  effect: (typeof effects)[number];
  speed: number;
  density: number;
  wind: number;
  paused: boolean;
};
// Change these values to set the first-visit experience for everyone.
export const defaults: Preferences = {
  theme: "midnight",
  effect: "fireflies",
  speed: 0.8,
  density: 16,
  wind: 0.5,
  paused: false,
};
const key = "charan-portfolio-preferences-v2";
function read(): Preferences {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "{}");
    return {
      theme: themes.includes(v.theme) ? v.theme : defaults.theme,
      effect: effects.includes(v.effect) ? v.effect : defaults.effect,
      speed: Number.isFinite(v.speed)
        ? Math.min(2, Math.max(0.25, v.speed))
        : defaults.speed,
      density: Number.isFinite(v.density)
        ? Math.min(60, Math.max(8, v.density))
        : defaults.density,
      wind: Number.isFinite(v.wind)
        ? Math.min(2, Math.max(-2, v.wind))
        : defaults.wind,
      paused: typeof v.paused === "boolean" ? v.paused : defaults.paused,
    };
  } catch {
    return defaults;
  }
}
export function usePreferences() {
  const [preferences, setPreferences] = useState(read);
  const [reducedMotion, setReducedMotion] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme;
    document.documentElement.dataset.motion =
      preferences.paused || reducedMotion ? "off" : "on";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        getComputedStyle(document.documentElement)
          .getPropertyValue("--bg")
          .trim(),
      );
    try {
      localStorage.setItem(key, JSON.stringify(preferences));
    } catch {
      /* Preferences still work without storage. */
    }
  }, [preferences, reducedMotion]);
  return { preferences, setPreferences, reducedMotion };
}
