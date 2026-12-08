import Link from "next/link";
import Image from "next/image";
import OrbitalScene from "@/components/OrbitalScene";

const projects = [
  {
    number: "01",
    name: "ChatView",
    category: "Developer tools / AI",
    description: "Take your AI coding workflow with you. Prompt your agent, review diffs and approve edits from your phone.",
    tags: ["AI coding", "Mobile", "Developer tools"],
    url: "https://chatview.app",
    accent: "violet",
  },
  {
    number: "02",
    name: "BlueFillet",
    category: "Hospitality / Digital experience",
    description: "An immersive digital home for contemporary food with Limpopo inspiration, from signature menus to memorable events.",
    tags: ["3D experience", "Web", "Hospitality"],
    url: "https://bluefillet.com",
    accent: "orange",
  },
  {
    number: "03",
    name: "PromptMenu",
    category: "AI / Hospitality",
    description: "An AI-powered platform for restaurants with interactive digital menus, image analysis and an assistant for menu questions.",
    tags: ["Next.js", "Azure AI", "TypeScript"],
    url: "https://promptmenu.xyz",
    accent: "blue",
  },
  {
    number: "04",
    name: "TaskyCodes",
    category: "Developer tools / Hackathon",
    description: "A command-line tool that creates ClickUp tasks with code attachments, and a DeveloperWeek 2022 hackathon prize winner.",
    tags: ["Node.js", "TypeScript", "CLI"],
    url: "https://devpost.com/software/taskycodes",
    accent: "green",
  },
  {
    number: "05",
    name: "Imperium",
    category: "Web3 / Community",
    description: "An exploration of decentralized project funding and community voting, developed through Bitcoin Startup Lab.",
    tags: ["Web3", "Python", "Blockchain"],
    url: "https://devpost.com/software/imperium-ctw5j7",
    accent: "violet",
  },
  {
    number: "06",
    name: "Multi Roles Vendor",
    category: "Open source / Commerce",
    description: "A WordPress plugin that simplifies vendor role assignment for WooCommerce marketplaces.",
    tags: ["WordPress", "WooCommerce", "PHP"],
    url: "https://wordpress.org/plugins/multi-roles-vendor/",
    accent: "orange",
  },
  {
    number: "07",
    name: "Morabaraba Duel",
    category: "Game development",
    description: "A modern take on the traditional Morabaraba game, built with Wix Velo and entered in Wix DevCon Hackathon 2022.",
    tags: ["JavaScript", "Wix Velo", "Game"],
    url: null,
    accent: "blue",
  },
];

const experience = [
  { period: "2026 — PRESENT", company: "RMB · FirstRand", role: "Developer", description: "Modernising internal audit applications and building secure cloud-based experiences with Next.js, Spring Boot and Microsoft Graph." },
  { period: "2026", company: "Ampath", role: "React Native / Python Developer", description: "Built and maintained in-house mobile and web applications with React Native, Python and the wider engineering team." },
  { period: "2025 — 2026", company: "Independent", role: "Freelance Developer", description: "Partnered with clients to bring applications to life, from cloud infrastructure and APIs to web and mobile interfaces." },
  { period: "2024 — 2025", company: "Atlas Finance", role: "C# Developer", description: "Built automation and communication services integrating MoEngage with internal systems." },
  { period: "2023 — 2024", company: "iOCO AppDev", role: "React Native Developer", description: "Contributed to the MyMTN NextGen mobile app and MTN Experience Manager." },
];

const skills = [
  { label: "FRONTEND & MOBILE", items: "React · Next.js · TypeScript · React Native · Flutter" },
  { label: "BACKEND & DATA", items: "Python · Django · Java · Spring Boot · C# · PostgreSQL" },
  { label: "CLOUD & AI", items: "Azure · AWS · OpenShift · Kubernetes · GenAI" },
];

export default function HomePage() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="William Mabotja, home"><span className="brand-mark">W<span>.</span></span><span className="brand-name">WILLIAM<br />MABOTJA</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#projects">Work</a><a href="#about">About</a><a href="#experience">Experience</a>
        </nav>
        <a className="header-contact" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main">
        <section className="hero shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> INDEPENDENT MIND. INFINITE POSSIBILITIES.</p>
            <h1>Building for<br /><em>what&apos;s next.</em></h1>
            <p className="hero-description">I&apos;m William, a software developer turning bold ideas into digital experiences that feel a little out of this world.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a><a className="text-link" href="#about">A little about me <span aria-hidden="true">↓</span></a></div>
            <nav className="hero-shortcuts" aria-label="Explore portfolio pages"><span>EXPLORE /</span><Link href="/cv-resume">CV</Link><Link href="/experience">Experience</Link><Link href="/certifications">Certifications</Link><Link href="/achievements">Achievements</Link></nav>
          </div>
          <div className="hero-art">
            <OrbitalScene />
            <Image className="hero-portrait" src="/william.svg" width={300} height={300} alt="Star-etched portrait of William Mabotja" priority />
            <div className="orbit-caption"><span>EXPLORING THE SPACE BETWEEN</span><strong>IDEA &amp; IMPACT</strong></div>
            <span className="art-index">W / 01</span>
          </div>
          <div className="hero-foot"><span>SOFTWARE · CLOUD · CREATIVE CODE</span><span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span></div>
        </section>

        <section className="section shell projects-section" id="projects">
          <div className="section-heading"><div><p className="eyebrow"><span className="section-number">01 /</span> SELECTED WORK</p><h2>Ideas in <em>motion.</em></h2></div><p>A collection of products, experiments and experiences built for the real world.</p></div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card project-${project.accent}`} key={project.name}>
                <div className="project-top"><span>{project.category}</span><span>{project.number} / 07</span></div>
                <div className="project-symbol" aria-hidden="true"><span>✳</span></div>
                <div className="project-content"><h3>{project.name}</h3><p>{project.description}</p><div className="project-bottom"><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{project.url && <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} (opens in a new tab)`}>↗</a>}</div></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="shell about-grid">
            <div><p className="eyebrow"><span className="section-number">02 /</span> THE PERSON BEHIND THE PIXELS</p><h2>Curiosity is<br /><em>my compass.</em></h2></div>
            <div className="about-copy"><p className="about-lead">Developer by craft.<br />Explorer by nature.</p><p>I&apos;m a self-taught software developer based in South Africa, working across web, mobile, cloud and AI. I love making complex things feel simple, useful and surprisingly human.</p><p>From financial services and telecommunications to independent products, I bring curiosity and a builder&apos;s mindset to every challenge.</p><div className="about-links"><Link className="text-link" href="/about">My story <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/cv-resume">View my CV <span aria-hidden="true">↗</span></Link></div></div>
          </div>
        </section>

        <section className="section shell" id="experience">
          <div className="section-heading"><div><p className="eyebrow"><span className="section-number">03 /</span> THE JOURNEY SO FAR</p><h2>Always <em>evolving.</em></h2></div><p>Different teams, different challenges, one constant: making things better through technology.</p></div>
          <div className="experience-list">{experience.map((item) => <article className="experience-row" key={item.company}><p className="experience-period">{item.period}</p><div><h3>{item.company}</h3><p className="experience-role">{item.role}</p></div><p className="experience-description">{item.description}</p></article>)}</div>
          <div className="about-links"><Link className="button button-outline" href="/cv-resume">Explore the full CV <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/experience">Explore the 3D career universe ↗</Link><Link className="text-link" href="/achievements">Achievements ↗</Link></div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="shell"><div className="section-heading"><div><p className="eyebrow"><span className="section-number">04 /</span> THE TOOLKIT</p><h2>Built to <em>build.</em></h2></div><p>A versatile toolkit for taking ideas from first sketch to production.</p></div><div className="skills-grid">{skills.map((skill) => <div className="skill-card" key={skill.label}><span>{skill.label}</span><p>{skill.items}</p></div>)}</div><div className="credentials"><span>MICROSOFT AZURE · FOUNDATIONAL C# · PCEP PYTHON</span><Link href="/certifications">Explore certifications ↗</Link></div></div>
        </section>

        <section className="section shell contact-section" id="contact"><p className="eyebrow"><span className="section-number">05 /</span> WHAT&apos;S NEXT?</p><h2>Let&apos;s make<br /><em>something matter.</em></h2><p>Have an idea, a challenge, or just want to say hello? I&apos;d love to hear from you.</p><a className="button button-primary" href="mailto:info@williammabotja.me">Start a conversation <span aria-hidden="true">↗</span></a></section>
      </main>
      <footer className="site-footer shell"><span>WILLIAM MABOTJA © {new Date().getFullYear()}</span><span>MADE ON EARTH. INSPIRED BY THE UNIVERSE.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}
