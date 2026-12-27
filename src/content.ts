export const git = "https://github.com/CharanReddyMuli";
export const email = "mulicharanreddy@gmail.com";
export const linked = "https://www.linkedin.com/in/CharanReddyMuli/";
export type Project = {
  title: string;
  tag: string;
  repo: string;
  summary: string;
  stack: string[];
  flow: string[];
  detail: string;
  lesson: string;
  // Optional screenshot in public/assets/projects/ (shown only in the details).
  image?: string;
  imageAlt?: string;
  visual?: "aqua" | "infrastructure" | "sync" | "audit";
};
// Add a project by copying an entry. Cards, details, and filters update automatically.
export const projects: Project[] = [
  {
    title: "AquaTrace",
    image: "",
    visual: "aqua",
    tag: "Cloud deployment",
    repo: "AquaTrace",
    summary: "A multi-tenant water quality dashboard for IoT devices.",
    stack: ["FastAPI", "PostgreSQL", "Docker"],
    flow: ["IoT device", "FastAPI", "PostgreSQL", "React"],
    detail:
      "A device sends readings to the API, and the dashboard gives each account a separate workspace. I used Docker Compose to bring up the services together and ran the stack on EC2.",
    lesson:
      "The API runs migrations before accepting requests. I keep SQLite for isolated tests and use PostgreSQL for the deployed application.",
  },
  {
    title: "Infrastructure Lab",
    image: "",
    visual: "infrastructure",
    tag: "Cloud infrastructure",
    repo: "",
    summary:
      "A personal AWS environment for running and monitoring containerized services.",
    stack: ["AWS EC2", "Linux", "Tailscale"],
    flow: ["Laptop", "Tailscale", "EC2", "Docker Compose"],
    detail:
      "I use a private network to administer Linux services and access PostgreSQL. Separate EBS volumes hold larger files so they can grow independently of the root filesystem.",
    lesson:
      "Running several services on a small instance made disk usage a recurring issue. I check mount points, container logs and service health before changing storage. The lab stays private.",
  },
  {
    title: "LeetCode Sync",
    image: "",
    visual: "sync",
    tag: "Automation",
    repo: "LeetCode-Sync",
    summary:
      "A GitHub Actions workflow that archives accepted solutions and resumes after interruptions.",
    stack: ["Python", "GitHub Actions", "SQLite"],
    flow: ["GraphQL", "Python", "SQLite", "GitHub"],
    detail:
      "I built this to stop copying accepted submissions into a repository by hand. The workflow generates folders and documentation, then publishes changes through the GitHub API.",
    lesson:
      "SQLite tracks progress between runs. Tracking file revisions and retrying failed operations lets the workflow resume unfinished work.",
  },
  {
    title: "Linux System Audit",
    image: "",
    visual: "audit",
    tag: "Security",
    repo: "oss-audit-24BCY10254",
    summary:
      "Bash utilities for reviewing permissions, package information and recent log events.",
    stack: ["Linux", "Bash"],
    flow: ["System files", "Shell scripts", "Report"],
    detail:
      "For an open-source software course I wrote small utilities that report system identity, inspect packages and summarize disk use and directory permissions.",
    lesson:
      "A keyword count gives a quick summary. Printing the last five matching log entries adds context for investigation.",
  },
];
export const skills = [
  ["Programming", "Python · Java · Bash"],
  ["Backend", "FastAPI · REST APIs · SQLAlchemy"],
  ["Cloud & Infrastructure", "AWS · Docker · Cloudflare · Tailscale"],
  ["Databases", "PostgreSQL · MySQL"],
  ["DevOps", "Linux · Git · GitHub · GitHub Actions"],
  ["Cybersecurity", "Kali Linux · Wireshark · Nmap · SSH"],
];

// Edit this section to update your introduction, availability, and writing.
export const profile = {
  name: "Charan Reddy Muli",
  shortName: "Charan",
  role: "Aspiring DevSecOps engineer",
  availability: "Open to internships · May 2027",
  headline: ["Thoughtful code.", "Resilient systems."],
  intro:
    "I build, automate, and secure things for the cloud. Turning curiosity into practical tools, one commit at a time.",
  about:
    "I’m a Computer Science student at VIT Bhopal, specializing in Cyber Security & Digital Forensics. I like understanding what happens beneath the interface—and making it work better.",
  approach:
    "My lab is where theory meets a real deployment: Linux services, containers, private networks, and the occasional broken build. I document what I learn along the way.",
  location: "Based in India",
  resume: "./assets/Resume.pdf",
};
export const notes = [
  {
    id: "leetcode-sync",
    title: "How I built LeetCode Sync",
    tag: "Automation",
    description: "From repetitive copying to a reliable workflow.",
  },
  {
    id: "Linux-file-system",
    title: "Making sense of the Linux filesystem",
    tag: "Linux",
    description: "A practical map of what lives where, and why.",
  },
  {
    id: "tcp_ip",
    title: "What actually happens over TCP/IP?",
    tag: "Networking",
    description: "Following the journey from an application to the network.",
  },
  {
    id: "linux",
    title: "Essential Linux commands",
    tag: "Linux",
    description: "Everyday tools for working comfortably in the terminal.",
  },
  {
    id: "sql",
    title: "SQL fundamentals",
    tag: "Database",
    description: "Working with relational data, one query at a time.",
  },
  {
    id: "isp_to_router",
    title: "From ISP to home router",
    tag: "Networking",
    description:
      "Understanding the connections behind everyday internet access.",
  },
];
export const activitySource =
  "https://raw.githubusercontent.com/CharanReddyMuli/Portfolio/main/data/";

// Technology cards: local logo filename, category, and a short real-world use.
export const technologies = [
  {
    name: "Python",
    logo: "python",
    category: "Development",
    use: "Automation scripts, APIs, and tools that remove repetitive work.",
  },
  {
    name: "Docker",
    logo: "docker",
    category: "Cloud & systems",
    use: "Containerized services and repeatable local and cloud deployments.",
  },
  {
    name: "AWS",
    logo: "amazonwebservices",
    category: "Cloud & systems",
    use: "EC2, IAM, S3, and EBS for deploying and managing my infrastructure lab.",
  },
  {
    name: "Linux",
    logo: "linux",
    category: "Cloud & systems",
    use: "Service management, permissions, shell workflows, and troubleshooting.",
  },
  {
    name: "Git",
    logo: "git",
    category: "Delivery",
    use: "Version control for projects and small, traceable changes.",
  },
  {
    name: "GitHub Actions",
    logo: "githubactions",
    category: "Delivery",
    use: "Scheduled workflows and automation for LeetCode Sync.",
  },
  {
    name: "PostgreSQL",
    logo: "postgresql",
    category: "Development",
    use: "Relational storage for deployed applications like AquaTrace.",
  },
  {
    name: "FastAPI",
    logo: "fastapi",
    category: "Development",
    use: "Python APIs that connect devices, data, and dashboards.",
  },
];
