import { skills, technologies } from "./content";

// Edit skill names and categories in content.ts → skills.
// Logos load automatically from public/assets/tech/<skill-name>.svg.
// Lowercase names and replace spaces with hyphens: GitHub Actions → github-actions.svg.
// These aliases preserve older filenames; no entry is needed for new logos.
export const skillLogos: Record<string, string> = {
  ...Object.fromEntries(technologies.map((tool) => [tool.name, tool.logo])),
  GitHub: "github",
  Java: "java",
  Bash: "bash",
  MySQL: "mysql",
  SQLAlchemy: "sqlalchemy",
};
export const skillNodes = skills.flatMap(([category, names]) =>
  names.split(" · ").map((name) => ({
    name,
    category,
    description: technologies.find((tool) => tool.name === name)?.use,
  })),
);
// Optional cross-category bridges. Tools in each category are linked automatically.
export const skillBridges = [
  ["Python", "FastAPI"],
  ["FastAPI", "Docker"],
  ["Docker", "Linux"],
  ["Docker", "PostgreSQL"],
  ["Git", "GitHub"],
  ["GitHub Actions", "Docker"],
  ["AWS", "Cloudflare"],
  ["Linux", "SSH"],
  ["Tailscale", "SSH"],
  ["SQLAlchemy", "PostgreSQL"],
];
