# Add or replace a skill logo

Drop your SVG into this folder using the filename below. No TypeScript edits needed.
Refresh the browser after adding a logo; rebuild the site before deploying.
Use an SVG with a viewBox so it scales cleanly. Transparent backgrounds work best.
Missing or broken images automatically show a category icon instead.

| Skill | Filename |
| --- | --- |
| Python | python.svg |
| Java | java.svg |
| Bash | bash.svg |
| FastAPI | fastapi.svg |
| REST APIs | rest-apis.svg |
| SQLAlchemy | sqlalchemy.svg |
| AWS | aws.svg |
| Docker | docker.svg |
| Cloudflare | cloudflare.svg |
| Tailscale | tailscale.svg |
| PostgreSQL | postgresql.svg |
| MySQL | mysql.svg |
| Linux | linux.svg |
| Git | git.svg |
| GitHub | github.svg |
| GitHub Actions | github-actions.svg |
| Kali Linux | kali-linux.svg |
| Wireshark | wireshark.svg |
| Nmap | nmap.svg |
| SSH | ssh.svg |

Existing amazonwebservices.svg and githubactions.svg remain supported as fallbacks.
For new skills, edit src/content.ts, then use the lowercase name with punctuation
and spaces replaced by a hyphen as the filename.
