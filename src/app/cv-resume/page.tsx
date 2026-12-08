import Link from "next/link";

const roles = [
  { company: "RMB · FirstRand Corporate Centre", role: "Developer · Group Internal Audit", period: "September 2026 – Present", description: "Architecting the GIA Calendar App with Next.js, Spring Boot and PostgreSQL; integrating Microsoft Graph and Entra ID; and supporting the secure migration of internal audit applications to AWS and OpenShift.", tech: "Next.js · Java · Spring Boot · PostgreSQL · AWS · OpenShift" },
  { company: "Ampath", role: "React Native / Python Developer", period: "June 2026 – September 2026", description: "Developed, deployed and maintained in-house mobile applications and worked across React, Python, C# and Java solutions.", tech: "React Native · Python · React · C# · Java" },
  { company: "Freelancing", role: "Freelance Developer", period: "January 2025 – June 2026", description: "Helped clients bring web and mobile applications to life, including a Django and Next.js platform deployed on AWS and Doculearn, a personal project built on Azure and Microsoft 365.", tech: "Next.js · Django · React Native · AWS · Azure · PostgreSQL" },
  { company: "Atlas Finance", role: "C# Developer", period: "September 2024 – January 2025", description: "Built automation and communication services integrating the MoEngage API with internal systems, using C# background services and Quartz.NET.", tech: "C# · Quartz.NET · Azure Functions · PostgreSQL" },
  { company: "iOCO AppDev (EOH)", role: "React Native Developer", period: "April 2023 – August 2024", description: "Contributed to the MyMTN NextGen mobile app and MTN Experience Manager, including payments, customer profiles, subscriptions and AI-powered search.", tech: "React Native · TypeScript · Azure AI · Next.js" },
  { company: "Wamly", role: "React Developer", period: "May 2022 – December 2022", description: "Built customer onboarding and management features for the Wamly product.", tech: "React · Java · Spring Boot · Python · AWS · PostgreSQL" },
  { company: "Freelance & contract", role: "Software Developer", period: "August 2020 – May 2022", description: "Delivered web, mobile and enterprise solutions with Digitlab, Empire Partner Foundation, AO Tech Group, Mobify Tracker, Flash Forward Productions and Flume. Led teams, mentored junior developers and built customer, payment and marketplace applications.", tech: "React · React Native · Flutter · Python · PHP · C# · Azure" },
  { company: "Self-employed", role: "Freelance Web Developer", period: "March 2015 – September 2018", description: "Created websites, booking systems and payment solutions for small businesses and individuals.", tech: "WordPress · PHP · C# · ASP.NET MVC · Ionic" },
];

const certifications = [
  "Foundational C# with Microsoft · August 2026",
  "PCEP – Certified Entry-Level Python Programmer · April 2025",
  "Microsoft Azure Administrator Associate · March 2024",
  "Microsoft Azure Data Scientist Associate · December 2023",
  "Microsoft Azure AI Engineer Associate · November 2023",
  "Microsoft Azure AI Fundamentals · September 2023",
  "Microsoft Azure Developer Associate · March 2022",
];

export default function CVPage() {
  return (
    <main className="portfolio cv-page">
      <div className="shell">
        <div className="cv-intro"><p className="eyebrow"><span className="section-number">THE FULL PICTURE /</span> WILLIAM MABOTJA</p><h1>Experience in <em>orbit.</em></h1><p>Software developer building across web, mobile, cloud and AI.</p><div className="about-links"><Link className="button button-outline" href="/cv-universe">Explore the 3D CV ↗</Link><a className="text-link" href="mailto:info@williammabotja.me">Get in touch ↗</a></div></div>
        <section className="cv-section"><p className="eyebrow"><span className="section-number">01 /</span> EXPERIENCE</p><div className="cv-roles">{roles.map((item) => <article className="cv-role" key={item.company}><p className="experience-period">{item.period}</p><div><h2>{item.company}</h2><p className="experience-role">{item.role}</p><p>{item.description}</p><p className="cv-tech">{item.tech}</p></div></article>)}</div></section>
        <section className="cv-section cv-two-column"><div><p className="eyebrow"><span className="section-number">02 /</span> CERTIFICATIONS</p><h2>Always learning.</h2><ul>{certifications.map((cert) => <li key={cert}>{cert}</li>)}</ul><Link className="text-link" href="/certifications">Explore certifications in 3D ↗</Link></div><div><p className="eyebrow"><span className="section-number">03 /</span> EDUCATION &amp; ACHIEVEMENTS</p><h2>Beyond the code.</h2><ul><li>National Diploma in Geographic Information Sciences · Esri South Africa · 2019</li><li>Bitcoin Startup Lab blockchain incubator · 2023–2024</li><li>DeveloperWeek hackathon winner · TaskyCodes · 2022</li></ul><Link className="text-link" href="/achievements">Explore achievements in 3D ↗</Link></div></section>
        <footer className="site-footer"><Link href="/">← BACK TO HOME</Link><span>MADE ON EARTH. INSPIRED BY THE UNIVERSE.</span></footer>
      </div>
    </main>
  );
}
