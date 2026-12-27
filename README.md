# Charan Reddy Muli · Portfolio

My personal portfolio for cloud infrastructure, automation, and cybersecurity work. Built with React, TypeScript, and Vite, it brings together project case studies, an interactive technology constellation, coding activity, and technical notes.

**Live website:** [charanreddy.qzz.io](https://charanreddy.qzz.io)  
**Vercel deployment:** [charanreddy0007.vercel.app](https://charanreddy0007.vercel.app)

[GitHub](https://github.com/CharanReddyMuli) · [LinkedIn](https://www.linkedin.com/in/CharanReddyMuli/) · [LeetCode](https://leetcode.com/u/CharanReddyMuli/) · [Email](mailto:mulicharanreddy@gmail.com)

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Local development](#local-development)
- [Repository structure](#repository-structure)
- [Content editing guide](#content-editing-guide)
- [Projects and images](#projects-and-images)
- [Skills and SVG logos](#skills-and-svg-logos)
- [GitHub and LeetCode data](#github-and-leetcode-data)
- [Technical notes](#technical-notes)
- [Themes and motion](#themes-and-motion)
- [Deployment](#deployment)
- [Validation and troubleshooting](#validation-and-troubleshooting)
- [Credits and license](#credits-and-license)

## Features

- **Rotating ASCII globe:** a canvas-rendered Earth with glowing connections and an India marker.
- **Project case studies:** concise text cards open a dialog with a project preview, implementation details, architecture steps, lessons, and repository links.
- **Technology constellation:** floating, connected skill cards with draggable positions, category highlighting, keyboard controls, and local SVG logos.
- **Coding activity:** GitHub and LeetCode views with contribution/submission history, statistics, language or difficulty breakdowns, and LeetCode badges.
- **Technical writing:** a collection of local HTML articles with a dedicated reader.
- **Contact section:** clickable GitHub, LinkedIn, email, and LeetCode logos, an email button, and copy-email support.
- **Appearance controls:** four themes, configurable ambient effects, saved preferences, and reduced-motion support.

The portfolio is a static frontend. It does not require a backend, database, or API key to run. Activity refreshes use publicly available JSON snapshots.

## Technology stack

| Area                     | Technology                                          |
| ------------------------ | --------------------------------------------------- |
| UI                       | React 19, TypeScript                                |
| Development and bundling | Vite 6                                              |
| Styling                  | CSS, Tailwind CSS 4 through its Vite plugin         |
| Interface icons          | Lucide React                                        |
| Technology logos         | Local SVG files, including Devicon assets           |
| Fonts                    | Inter Variable and IBM Plex Mono through Fontsource |
| Animation                | Canvas, CSS, and `requestAnimationFrame`            |
| Hosting configuration    | Vercel                                              |

Exact dependency versions are recorded in [package.json](package.json) and [package-lock.json](package-lock.json).

## Local development

### Prerequisites

- Node.js 22.12+ and npm.
- A local copy of this repository.

From the project directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the development server rather than opening `index.html` directly from the filesystem.

### Available commands

| Command           | Purpose                                                      |
| ----------------- | ------------------------------------------------------------ |
| `npm ci`          | Install the dependency versions in the lockfile              |
| `npm run dev`     | Start the development server                                 |
| `npm test`        | Run TypeScript checking with `tsc --noEmit`                  |
| `npm run build`   | Check TypeScript and generate the production site in `dist/` |
| `npm run preview` | Serve the existing production build locally                  |

To inspect a production build:

```sh
npm run build
npm run preview
```

`npm test` is a type check; it is not a browser or unit-test suite.

## Repository structure

```text
portfolio/
├── src/
│   ├── main.tsx              # Page sections, navigation, contact, project dialog
│   ├── content.ts            # Profile, projects, skills, notes, and public links
│   ├── AsciiGlobe.tsx        # Rotating ASCII globe and network routes
│   ├── Skills.tsx            # Interactive technology constellation
│   ├── skillMap.ts           # Logo aliases and cross-category connections
│   ├── ProjectVisual.tsx     # Project screenshots and built-in illustrations
│   ├── Activity.tsx          # GitHub/LeetCode snapshots and activity display
│   ├── Appearance.tsx        # Appearance controls
│   ├── preferences.ts        # Defaults, saved settings, reduced-motion state
│   ├── Ambience.tsx          # Hero background effects
│   ├── style.css             # Layout and component styling
│   └── Terminal.tsx          # Legacy component; not mounted on the current page
├── data/
│   ├── gitResponse.json      # Bundled GitHub fallback snapshot
│   ├── LeetcodeResponse.json # Bundled LeetCode fallback snapshot
│   └── github_heatmap.svg    # Retained asset; current heatmap uses JSON
├── public/
│   ├── assets/
│   │   ├── Resume.pdf
│   │   ├── projects/         # Add project screenshots here
│   │   └── tech/             # Skill and contact logos
│   ├── notes/                # Articles and notes reader
│   ├── themes.css            # Shared theme variables
│   ├── theme-init.js         # Initial theme for the notes reader
│   └── mark.svg              # Site icon
├── index.html                # Entry page, metadata, initial theme
├── vite.config.ts
├── vercel.json
└── package.json
```

## Content editing guide

Most content changes belong in [src/content.ts](src/content.ts).

| Change                                       | Edit                                                           |
| -------------------------------------------- | -------------------------------------------------------------- |
| Name, role, location, headline, introduction | `profile` in `src/content.ts`                                  |
| About paragraphs                             | `profile.about` and `profile.approach`                         |
| GitHub, LinkedIn, email                      | `git`, `linked`, and `email` exports                           |
| Résumé                                       | Replace `public/assets/Resume.pdf`, or update `profile.resume` |
| Project cards and case studies               | `projects` array                                               |
| Skill names and categories                   | `skills` array                                                 |
| Descriptions for selected technologies       | `technologies` array                                           |
| Connections between skill categories         | `skillBridges` in `src/skillMap.ts`                            |
| Article cards                                | `notes` array                                                  |
| Contact heading and supporting text          | Contact section in `src/main.tsx`                              |
| LeetCode profile links                       | `src/main.tsx` and `src/Activity.tsx`                          |
| Page title, description, social metadata     | `index.html`                                                   |
| Initial appearance                           | `defaults` in `src/preferences.ts`                             |
| Theme colors                                 | `public/themes.css`                                            |

Fields in `profile` are not all displayed automatically. For example, the current page does not render the internship availability field.

## Projects and images

### Add a project

Add an object to `projects` in [src/content.ts](src/content.ts). This example is a template; replace its text with your own project information:

```ts
{
  title: "My Project",
  tag: "Automation",
  repo: "my-project",
  summary: "A short explanation of the problem this project solves.",
  stack: ["Python", "FastAPI", "Docker"],
  flow: ["Client", "API", "Database"],
  detail: "Explain what you built and the implementation choices you made.",
  lesson: "Describe a concrete lesson or tradeoff from the project.",
  image: "./assets/projects/my-project.webp",
  imageAlt: "The main dashboard of My Project",
},
```

The project card, detail dialog, and category filter are generated from the array. No extra JSX is needed.

- `tag` is the category shown on the card and used by the filters. Filters match the exact tag.
- `repo` is the repository name appended to the configured GitHub profile URL. Leave it empty for a private project.
- `flow` controls the architecture steps displayed in the case study.
- `image` and `imageAlt` are optional.
- Keep at least one project in the array; the current dialog expects a selected project to exist.

### Add or replace an image

1. Place the image in `public/assets/projects/`.
2. Set the project's `image` to `./assets/projects/your-file.webp`.
3. Add a meaningful `imageAlt` description.
4. Refresh locally and open the project card to inspect the preview.

Project cards intentionally contain **text only**. Images appear above the details inside the dialog. The preview preserves the image's proportions instead of cropping it to fill the area.

WebP, PNG, JPG, and SVG can be used. File paths are case-sensitive on deployment: `Dashboard.webp` and `dashboard.webp` are different names.

### Built-in illustrations

The existing projects use optional conceptual illustrations:

| `visual` value   | Illustration                         |
| ---------------- | ------------------------------------ |
| `aqua`           | Water-quality dashboard              |
| `infrastructure` | Private cloud infrastructure diagram |
| `sync`           | LeetCode-to-GitHub workflow          |
| `audit`          | Linux audit terminal                 |

A custom `image` takes priority. If the image fails to load, the configured built-in illustration is used. Omit both `image` and `visual` for a case study without a preview. These illustrations are concept views, not live project telemetry.

See the [project image guide](public/assets/projects/README.md) for a shorter reference.

## Skills and SVG logos

### Edit skill groups

The constellation is generated from `skills` in `src/content.ts`:

```ts
["Programming", "Python · Java · Bash"],
["Cloud & Infrastructure", "AWS · Docker · Cloudflare · Tailscale"],
```

Separate names with `·`, including the spaces. Use distinct skill names so each node can be identified consistently.

The current toolkit contains 20 skills across Programming, Backend, Cloud & Infrastructure, Databases, DevOps, and Cybersecurity. Cards, category controls, and same-category connections update from this list.

### Add a logo without editing code

Drop an SVG into `public/assets/tech/` using the lowercase skill name, with spaces and punctuation replaced by hyphens:

| Skill          | SVG filename         |
| -------------- | -------------------- |
| Python         | `python.svg`         |
| AWS            | `aws.svg`            |
| Cloudflare     | `cloudflare.svg`     |
| REST APIs      | `rest-apis.svg`      |
| GitHub Actions | `github-actions.svg` |
| Kali Linux     | `kali-linux.svg`     |

Refresh the page after adding the file. For the live site, rebuild and deploy the updated assets.

Use SVGs with a `viewBox` so they scale correctly. Transparent backgrounds usually fit the cards best. Existing aliases such as `amazonwebservices.svg` and `githubactions.svg` continue to work. Missing or broken logos fall back to a category icon.

The [logo filename guide](public/assets/tech/README.md) lists all current skill filenames.

### Edit connections

Tools in the same group connect automatically. Add cross-category connections in `skillBridges` in [src/skillMap.ts](src/skillMap.ts):

```ts
["Python", "FastAPI"],
["FastAPI", "Docker"],
["Docker", "PostgreSQL"],
```

Use the exact skill names from `content.ts`. Connections whose endpoints are missing are skipped.

### Interact with the map

- Drag a card to reposition it.
- Click a card to read its description and highlight its connections.
- Choose a category to highlight its tools; other nodes remain visible but dimmed.
- Focus a card and use arrow keys to move it; Escape restores its position.
- Use Reset to restore the layout and selection.
- Use Pause to stop floating motion.

Positions are temporary and reset when the board is resized. Category fallback icons are defined in `categoryIcons` in `src/Skills.tsx`; adjust that list if you reorder or extend the categories.

## GitHub and LeetCode data

### How updates work

1. The app starts with the bundled snapshots in `data/`.
2. `Activity.tsx` requests updated JSON from `activitySource` in `src/content.ts`.
3. It checks for updates on mount and every **15 minutes** while mounted.
4. Valid responses replace the displayed snapshot. Failed requests or unusable responses retain the previous data.

The configured source is:

```text
https://raw.githubusercontent.com/CharanReddyMuli/Portfolio/main/data/
```

The activity panel displays GitHub contribution totals, repositories, followers, active days, and language breakdowns. Its LeetCode view displays solves, streak, acceptance, active days, difficulty counts, ranking, and badges from the snapshot.

### What must be maintained separately

The frontend reads data; it does **not** collect fresh account statistics itself. This checkout does not contain a scheduled GitHub Actions updater. If your main repository already has an updater, preserve its workflow, scripts, and secrets when merging changes.

- Keep `gitResponse.json` and `LeetcodeResponse.json` compatible with the structures consumed by `src/Activity.tsx`.
- Change `activitySource` when forking or moving the snapshot repository or branch.
- Refresh bundled snapshots periodically so the fallback stays useful.
- Keep API tokens in your upstream updater's secret storage, not frontend files.

Displayed values are snapshots, not guaranteed real-time statistics. Remote caching may delay changes. The heatmap date range comes from the GitHub calendar; LeetCode submissions are displayed within that same range.

A remote snapshot update can appear without rebuilding the website. Updating the bundled fallback requires a rebuild. Bundled data provides a fallback when refresh requests fail; the site is not configured as an offline PWA.

## Technical notes

To add an article:

1. Create `public/notes/my-topic.html` using an existing article as a reference.
2. Add `my-topic.html` to the allowed article list in `public/notes/notes.html`.
3. Add an entry to `notes` in `src/content.ts`:

```ts
{
  id: "my-topic",
  title: "What I learned about my topic",
  tag: "Linux",
  description: "A brief explanation of what the reader will learn.",
},
```

The `id` must match the filename without `.html`. Open the card locally to confirm the reader loads the intended article. Match filename capitalization exactly.

## Themes and motion

The Appearance menu provides:

- **Themes:** Midnight, Paper, Forest, and Rose.
- **Effects:** Fireflies, Blossoms, Snow, or None.
- **Controls:** speed, density, wind, pause, and reset.

The initial experience is Midnight with Fireflies. Change the `defaults` object in `src/preferences.ts` to adjust it.

If changing the default theme, also update the fallback in `index.html` and `public/theme-init.js` so the initial paint and notes reader agree with the app. Colors live in `public/themes.css`.

Preferences are saved in localStorage under `charan-portfolio-preferences-v2`. Returning visitors keep their saved choices until they reset them. The notes reader shares the theme setting. Operating-system reduced-motion preferences stop the animated globe, floating skills, and ambient effects.

## Deployment

The portfolio is published at:

- **Custom domain:** [charanreddy.qzz.io](https://charanreddy.qzz.io)
- **Vercel URL:** [charanreddy0007.vercel.app](https://charanreddy0007.vercel.app)

### Vercel project settings

[vercel.json](vercel.json) declares the build settings:

| Setting                        | Value           |
| ------------------------------ | --------------- |
| Framework                      | Vite            |
| Build command                  | `npm run build` |
| Output directory               | `dist`          |
| Frontend environment variables | None required   |

For a new deployment, import the repository into Vercel and use those settings. Manage the custom domain in the hosting project's domain configuration. With Git deployment enabled, changes pushed to the configured production branch trigger a new deployment.

The configuration also sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

### Other static hosts

Run `npm run build` and publish the contents of `dist/`. Preserve the `assets/`, `notes/`, and other generated paths. Articles and the résumé are real static files, so the current site does not need a catch-all route rewrite.

Vite uses a relative asset base. If deploying under a subdirectory, review root-relative references such as `/themes.css` in `index.html` before publishing.

## Validation and troubleshooting

Before deploying a content or layout change:

```sh
npm test
npm run build
npm run preview
```

Type checking and building do not replace a visual review. Check desktop and mobile widths, keyboard navigation, theme changes, project dialogs, image loading, skill dragging, article links, and the contact buttons.

| Problem                                | Check                                                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| New logo shows a fallback icon         | Filename, capitalization, SVG validity, and the `public/assets/tech/` location; refresh after adding it |
| Project image is missing               | `image` path, file extension, capitalization, and whether the file was included in deployment           |
| New project category is unexpected     | Filters use exact `tag` strings; standardize capitalization and wording                                 |
| Activity appears out of date           | Upstream JSON, `activitySource`, updater status, network access, and caching                            |
| Theme does not match new defaults      | Existing saved preferences; use Appearance → Reset                                                      |
| Article does not open                  | Article filename, the reader's allowed list, and matching `notes` ID                                    |
| Email button does not open a composer  | A local email handler may not be configured; use the copy-email control                                 |
| Site fails when opened as a local file | Use `npm run dev` or `npm run preview` over HTTP                                                        |

## Credits and license

- Interface icons: Lucide React.
- Technology logos include Devicon assets; the included notice is in [public/assets/tech/LICENSE.txt](public/assets/tech/LICENSE.txt).
- Fonts: Inter Variable and IBM Plex Mono through Fontsource.
- Brand names and logos belong to their respective owners.

The repository includes an [MIT license](LICENSE). Retain applicable license and attribution notices when reusing code or assets.
