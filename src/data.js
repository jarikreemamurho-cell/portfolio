// Edit this file to change what shows on the site. No code changes needed.

export const profile = {
  name: "Jarikre Emamurho",
  handle: "jarikre",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Data Analyst",
    "Whitehat Tester",
  ],
  tagline: "I build things for the web, make sense of data, and break my own apps before anyone else can.",
  bio: [
    "I'm Jarikre Emamurho, a developer who works across the whole stack. I build fast, responsive interfaces, design the APIs and databases behind them, and turn raw data into clear answers.",
    "I also test applications the way an attacker would, ethically and with permission, so what I ship holds up in the real world. Clean code, solid security and honest results are what I care about.",
  ],
  email: "jarikreemamurho@gmail.com",
  github: "https://github.com/jarikreemamurho-cell",
  linkedin: "https://www.linkedin.com/in/jarikre-emamurho-6a7223422",
};

export const skills = [
  {
    title: "Frontend",
    icon: "</>",
    items: ["HTML", "CSS", "JavaScript", "Tailwind", "React", "Next.js"],
  },
  {
    title: "Backend",
    icon: "{ }",
    items: ["Node.js", "Go", "Python", "MySQL", "phpMyAdmin"],
  },
  {
    title: "Data",
    icon: "[#]",
    items: ["NumPy", "pandas", "Matplotlib", "Streamlit"],
  },
  {
    title: "Security",
    icon: "#!_",
    items: ["Web app testing", "Vulnerability assessment", "Secure coding"],
  },
];

export const projects = [
  {
    title: "Wolfscan",
    description: "A security scanner for your own sites and code. Checks open ports, HTTPS certificates, security headers, cookies and exposed files like .env and .git, then scans source code for hardcoded secrets and injection patterns. Gives a pass/warn/fail verdict with fixes.",
    tags: ["Python", "Security", "TLS"],
    link: "https://github.com/jarikreemamurho-cell/wolfscan",
  },
  {
    title: "Wolfcrawler",
    description: "A focused web crawler. Give it a topic and it follows the most promising links first, scores each page for relevance, respects robots.txt and saves the best matches with snippets to JSON and CSV.",
    tags: ["Python", "BeautifulSoup", "Requests"],
    link: "https://github.com/jarikreemamurho-cell/wolfcrawler",
  },
  {
    title: "This Portfolio",
    description: "The site you are on. A dark, green, terminal-style portfolio with matrix rain, typing roles and scroll animations. Fast, responsive and deployed on Vercel.",
    tags: ["Astro", "CSS", "JavaScript", "Vercel"],
    link: "https://github.com/jarikreemamurho-cell/portfolio",
  },
  {
    title: "More on GitHub",
    description: "Smaller projects and experiments. Browse all my repositories.",
    tags: ["GitHub"],
    link: "https://github.com/jarikreemamurho-cell",
  },
];
