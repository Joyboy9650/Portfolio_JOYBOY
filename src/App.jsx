import { useEffect, useState } from "react";
import heroImage from "./assets/hero-ai-command-center.png";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  BarChart3,
  Cpu,
  ExternalLink,
  Terminal,
  Sparkles,
  GraduationCap,
  MapPin,
  Send,
  Layers3,
  Radar,
  Moon,
  Sun,
} from "lucide-react";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Journey", "journey"],
  ["Contact", "contact"],
];

const skills = [
  { name: "React", group: "Frontend", level: "Learning", icon: "⚛" },
  { name: "Node.js", group: "Backend", level: "Learning", icon: "⬡" },
  { name: "Express", group: "Backend", level: "Learning", icon: "⬢" },
  { name: "JavaScript", group: "Frontend", level: "Building", icon: "JS" },
  { name: "HTML", group: "Frontend", level: "Building", icon: "⌘" },
  { name: "CSS", group: "Frontend", level: "Building", icon: "⟁" },
  { name: "Python", group: "AI", level: "Practiced", icon: "Py" },
  { name: "SQL / MySQL", group: "DataBase", level: "Practiced", icon: "▤" },
  { name: "MongoDB", group: "DataBase", level: "Learning", icon: "▤" },
  { name: "Power BI", group: "Data", level: "Practiced", icon: "▥" },
  { name: "Tableau", group: "Data", level: "Practiced", icon: "▥" },
  { name: "Excel", group: "Data", level: "Practiced", icon: "▦" },
  { name: "Pandas", group: "AI", level: "Practiced", icon: "Pd" },
  { name: "NumPy", group: "AI", level: "Practiced", icon: "Np" },
  { name: "Matplotlib", group: "Data", level: "Practiced", icon: "Mp" },
  { name: "Seaborn", group: "Data", level: "Practiced", icon: "Sb" },
];

const projects = [
  {
    number: "01",
    type: "DATA ANALYTICS",
    title: "Netflix Content Analysis",
    description:
      "Explore content trends, genres, release patterns and catalog insights using Python, SQL and visualization.",
    tags: ["Python", "Pandas", "Power BI"],
    color: "coral",
    link: "https://github.com/Joyboy9650/Netflix-PowerBI-Dashboard",
    Link2: "https://github.com/Joyboy9650/Netflix-Content-Analysis",
  },
  {
    number: "02",
    type: "BUSINESS INTELLIGENCE",
    title: "E-commerce Sales Dashboard",
    description:
      "A sales dashboard concept focused on KPIs, category performance and making business data easier to understand.",
    tags: ["Excel", "SQL", "Power BI"],
    color: "blue",
    link: "https://github.com/Joyboy9650/ecommerce-sales-analysis",
  },
  {
    number: "03",
    type: "AI / MULTIMODAL",
    title: "Multimodal Deepfake Detection",
    description:
      "A research project exploring audio and visual signals with transformer-based models for deepfake detection.",
    tags: ["PyTorch", "Wav2Vec2", "RoBERTa"],
    color: "violet",
    link: "https://github.com/Joyboy9650",
  },
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [theme, setTheme] = useState(
    () =>
      window.localStorage.getItem("joyboy-theme") === "light"
        ? "light"
        : "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("joyboy-theme", theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function handleContact(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="JOYBOY home">
          <span className="brand-mark">
            <Radar size={30} />
          </span>
          <span>
            JOY<span className="accent">BOY</span>
          </span>
          <span>
            <small>
              <b>CREATIVE SYSTEMS</b>
            </small>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-navigation"
          className={menuOpen ? "nav-links open" : "nav-links"}
        >
          {navItems.map(([label, id]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="resume-link"
            href="https://github.com/Joyboy9650"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={25} />
          </a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={() =>
            setTheme((current) => (current === "dark" ? "light" : "dark"))
          }
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          aria-pressed={theme === "light"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </header>

      <main>
        <section className="hero scene" id="home">
          <div className="hero-grid"></div>
          <div className="hero-copy">
            <div className="system-status">
              <span className="pulse-dot"></span>JOYBOY SYSTEM{" "}
              <span className="status-divider">|</span> ONLINE
            </div>
            <p className="eyebrow">WELCOME TO MY WORLD</p>
            <h1>
              <span className="gradient-text">Ideas into reality.</span>
              <br />
              <span className="name-line">
                I'm <u>Rahul Kumar.</u>
              </span>
            </h1>
            <p className="hero-role">
              Developer <i>|</i> Data Enthusiast <i>|</i> Problem Solver
            </p>
            <p className="hero-description">
              I build useful digital experiences by bringing together code, data
              and curiosity. Currently exploring React, analytics and AI.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={25} />
              </a>
              <a className="button button-ghost" href="#contact">
                Start a conversation <Mail size={25} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <span className="mini-line"></span> BASED IN NEW DELHI, INDIA
              </span>
              <i>|</i>
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Digital face and data network command-center image"
          >
            <figure className="hero-portrait-frame">
              <img
                src={heroImage}
                alt="Glowing digital face surrounded by cyan data and network graphics"
                className="hero-image"
                fetchPriority="high"
              />
            </figure>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line"></span> SCROLL TO EXPLORE{" "}
            <ArrowDown size={25} />
          </a>
          <div className="hero-index">
            01 <span>/</span> 06
          </div>
        </section>
        <section className="about section-shell scene" id="about">
          <div className="about-visual">
            <div className="portrait-frame">
              <img
                src={`${import.meta.env.BASE_URL}rahul.png`}
                alt="Rahul Kumar outdoors in the mountains"
                className="profile-image"
                loading="lazy"
              />
              <div className="portrait-corner corner-a"></div>
              <div className="portrait-corner corner-b"></div>
              <span className="frame-label top-label">
                <b>IDENTITY / 001</b>
              </span>
              <span className="frame-label bottom-label">
                <b>Joyboy X Freedom</b>
              </span>
            </div>
            <div className="quote-card">
              “Stay curious.
              <br />
              <span>Keep building.</span>”— <small>JOYBOY PRINCIPLE</small>
            </div>
          </div>
          <div className="about-copy">
            <SectionHeading
              eyebrow="02 / THE PERSON BEHIND THE CODE"
              title={
                <>
                  {" "}
                  <span className="gradient-text">
                    <u>A little about me.</u>
                  </span>
                </>
              }
              text="A curious builder who enjoys turning messy problems into clear, useful experiences."
            />
            <p className="body-copy">
              I'm Rahul Kumar, a Computer Science graduate interested in
              frontend development, data analytics and AI. I like learning by
              building: testing ideas, exploring data and creating projects that
              solve practical problems.
            </p>
            <div className="fact-grid">
              <div className="fact-card">
                <GraduationCap />
                <span>EDUCATION</span>
                <strong>
                  Bachelor of Technology . CSE(Computer Science and Engineering)
                </strong>
                <small>
                  Guru Gobind Singh Indraprastha University · 2022 - 2026
                </small>
              </div>
              <div className="fact-card">
                <MapPin />
                <span>LOCATION</span>
                <strong>New Delhi, India</strong>
                <small>
                  <u>
                    <b>Open to opportunities</b>
                  </u>
                </small>
              </div>
            </div>
            <div className="about-bottom">
              <span className="availability">
                <i />
                <u>OPEN TO LEARNING & OPPORTUNITIES</u>
              </span>
              <a className="text-link" href="#journey">
                Explore my journey <ArrowUpRight size={28} />
              </a>
            </div>
          </div>
        </section>
        <section className="skills section-shell scene" id="skills">
          <SectionHeading
            eyebrow="03 / MY TOOLKIT"
            title={
              <>
                <span className="gradient-text">Skills & Systems.</span>
              </>
            }
            text="Tools I use today—and the ones I'm actively growing with."
          />
          <div className="skill-toolbar">
            <div className="skill-tabs">
              {["All", "Frontend", "Backend", "DataBase", "Data" ,"AI"].map((tab) => (
                <button
                  key={tab}
                  className={filter === tab ? "selected" : ""}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="tiny-label">
              <Sparkles size={15} /> ALWAYS LEARNING
            </span>
          </div>
          <div className="skills-grid">
            {skills
              .filter((s) => filter === "All" || s.group === filter)
              .map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <div className="skill-symbol">{skill.icon}</div>
                  <div>
                    <h3>{skill.name}</h3>
                    <p>{skill.group}</p>
                  </div>
                  <span className="skill-level">{skill.level}</span>
                </article>
              ))}
          </div>
          <div className="skills-foot">
            <div className="skill-orbit">
              <div className="orbit-core">
                <Cpu size={40} />
                <span>
                  LEARN
                  <br />
                  BUILD
                  <br />
                  REPEAT
                </span>
              </div>
              <i className="orbit-ring ring-a"></i>
              <i className="orbit-ring ring-b"></i>
            </div>
            <div className="skills-note">
              <span className="eyebrow"><u><b>CURRENT FOCUS</b></u></span>
              <h3>
                From foundations to{" "}
                <span className="accent"><u>Real Products.</u></span>
              </h3>
              <p>
                I'm strengthening React and JavaScript while continuing to build
                with Python, SQL and analytics tools. This portfolio is part of
                that journey.
              </p>
              <div className="focus-tags">
                <span><u><b>React</b></u></span>
                <span><u><b>JavaScript</b></u></span>
                <span><u><b>Data storytelling</b></u></span>
              </div>
            </div>
          </div>
        </section>
        <section className="projects section-shell scene" id="projects">
          <SectionHeading
            eyebrow="04 / SELECTED WORK"
            title={
              <>
                <span className="gradient-text">Built with curiosity.</span>
              </>
            }
            text="A few projects that connect data, software and real-world questions."
          />
          <div className="project-grid">
            {projects.map((p) => (
              <article className={`project-card ${p.color}`} key={p.number}>
                <div className="project-art">
                  <span className="project-number">{p.number} / PROJECT</span>
                  <div className="project-art-shape">
                    {p.number === "01" ? (
                      <BarChart3 size={80} />
                    ) : p.number === "02" ? (
                      <Database size={80} />
                    ) : (
                      <Cpu size={80} />
                    )}
                  </div>
                  <span className="project-art-label">{p.type}</span>
                </div>
                <div className="project-info">
                  <span className="eyebrow">{p.type}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tag-list">
                    {p.tags.map((tag) => (
                      <span key={tag}><u><b>{tag}</b></u></span>
                    ))}
                  </div>
                  <a
                    className="project-link"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore project <ArrowUpRight size={20} />
                    
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="project-foot">
            <span>
              <Layers3 size={20} /> MORE EXPERIMENTS IN PROGRESS
            </span>
            <a
              className="text-link"
              href="https://github.com/Joyboy9650"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
        <section className="journey section-shell scene" id="journey">
          <div className="journey-head">
            <SectionHeading
              eyebrow="05 / THE ROAD SO FAR"
              title={
                <>
                 <span className="gradient-text">Still becoming more.</span>
                </>
              }
              text="A learning journey shaped by practice, projects and curiosity."
            />
          </div>
          <div className="journey-layout">
            <div className="timeline">
              {[
                [
                  "2022",
                  "Started the B.Tech CSE journey",
                  "Built programming foundations and explored computer science.",
                ],
                [
                  "2023",
                  "Discovered data analytics",
                  "Practiced Python, Excel and SQL to make sense of data.",
                ],
                [
                  "2024",
                  "Built projects and dashboards",
                  "Worked on analytics projects and data visualization.",
                ],
                [
                  "2025",
                  "Explored AI and multimodal systems",
                  "Learned about transformer-based approaches and deepfake detection.",
                ],
                [
                  "2026",
                  "Graduated and building forward",
                  "Growing frontend skills while pursuing development and analytics opportunities.",
                ],
              ].map(([year, title, desc]) => (
                <div className="timeline-item" key={year}>
                  <div className="timeline-year">{year}</div>
                  <div className="timeline-node"></div>
                  <div className="timeline-content">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <aside className="journey-side">
              <div className="journey-side-icon">
                <GraduationCap size={31} />
              </div>
              <span className="eyebrow">FOUNDATION</span>
              <h3>B.Tech in Computer Science & Engineering</h3>
              <p>JIMS Greater Noida · IP University</p>
              <div className="side-divider"></div>
              <span className="eyebrow">MINDSET</span>
              <h3>Learn it. Build it. Improve it.</h3>
              <p>The goal is progress through consistent hands-on work.</p>
              <a className="button button-ghost" href="#contact">
                Let's connect <ArrowUpRight size={15} />
              </a>
            </aside>
          </div>
        </section>
        <section className="contact section-shell scene" id="contact">
          <div className="contact-orb"></div>
          <div className="contact-copy">
            <SectionHeading
              eyebrow="06 / OPEN CHANNEL"
              title={
                <>
                  Let's build something{" "}
                  <span className="gradient-text">meaningful.</span>
                </>
              }
              text="Have an opportunity, project idea or simply want to connect? Send a message."
            />
            <div className="contact-links">
              <a href="mailto:rahulsingh9971264983@gmail.com">
                <Mail />
                <span>
                  <small>EMAIL</small>
                  <strong>rahulsingh9971264983@gmail.com</strong>
                </span>
                <ArrowUpRight size={20} />
              </a>
              <a
                href="https://github.com/Joyboy9650"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 />
                <span>
                  <small>GITHUB</small>
                  <strong>github.com/Joyboy9650</strong>
                </span>
                <ArrowUpRight size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/rahul-kumar-407a36202/"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink />
                <span>
                  <small>LINKEDIN</small>
                  <strong>https://www.linkedin.com/in/rahul-kumar-407a36202/</strong>
                </span>
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContact}>
            <span className="form-topline">
              <Terminal size={20} /> <u>TRANSMISSION FORM{" "}</u>
              <span>SECURE CHANNEL</span>
            </span>
            <label>
              Your name
              <input required placeholder="Name" />
            </label>
            <label>
              Your email
              <input required type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea
                required
                rows="4"
                placeholder="Tell me what you're thinking..."
              />
            </label>
            <button className="button button-primary" type="submit">
              <Send size={15} /> {sent ? "Message drafted" : "Prepare message"}{" "}
              <ArrowUpRight size={15} />
            </button>
            {sent && (
              <p className="form-note">
                Form preview complete. Connect a form service or backend to send
                messages.
              </p>
            )}
            <p className="form-note">
              connect a backend to receive messages.(under PROGRESS)
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <Radar size={18} />
          </span>
          <span>
            JOY<span className="accent">BOY</span>
          </span>
        </a>
        <p>
          DESIGNED TO KEEP BUILDING <span>·</span> © {new Date().getFullYear()}{" "}
          RAHUL KUMAR
        </p>
        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
}
export default App;
