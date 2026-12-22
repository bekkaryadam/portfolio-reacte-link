import { useState } from "react";
import SpaceBackground from "./components/SpaceBackground.jsx";
import Title3D from "./components/Title3D.jsx";
import photo from "./assets/adam.jpg";
import useReveal from "./components/useReveal.js";

// Small inline SVG icon set: no icon package or external dependency required.
const iconPaths = {
  ArrowUpRight: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
  Github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7A5.2 5.2 0 0 0 18.8 4a4.8 4.8 0 0 0-.1-3S17.5.7 15 2.5a13.3 13.3 0 0 0-7 0C5.5.7 4.3 1 4.3 1A4.8 4.8 0 0 0 4.2 4 5.2 5.2 0 0 0 2.8 7.7c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 17.1V22"/></>,
  Linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
  Instagram: <><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  Mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></>,
  Menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  X: <><path d="m18 6-12 12M6 6l12 12"/></>,
  Code2: <><path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16"/></>,
  Palette: <><path d="M12 22a10 10 0 1 1 10-10c0 1.7-1.3 3-3 3h-1.8a1.2 1.2 0 0 0-.9 2c.4.5.7 1 .7 1.6 0 1.9-2 3.4-5 3.4Z"/><path d="M7.5 10h.01M10 6.5h.01M15 6.5h.01M17.5 10h.01"/></>,
  Sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14ZM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z"/></>,
  Globe2: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></>
};
function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}
const ArrowUpRight = (props) => <Icon name="ArrowUpRight" {...props} />;
const Github = (props) => <Icon name="Github" {...props} />;
const Linkedin = (props) => <Icon name="Linkedin" {...props} />;
const Instagram = (props) => <Icon name="Instagram" {...props} />;
const Mail = (props) => <Icon name="Mail" {...props} />;
const Menu = (props) => <Icon name="Menu" {...props} />;
const X = (props) => <Icon name="X" {...props} />;
const Code2 = (props) => <Icon name="Code2" {...props} />;
const Palette = (props) => <Icon name="Palette" {...props} />;
const Sparkles = (props) => <Icon name="Sparkles" {...props} />;
const Globe2 = (props) => <Icon name="Globe2" {...props} />;

const projects = [
  { number: "01", type: "BRANDING / GRAPHIC DESIGN", title: "AIR IX", desc: "A fresh visual identity for a next-generation drone delivery brand.", tags: ["Brand identity", "Illustrator", "Print"], tone: "project-blue", symbol: "✦" },
  { number: "02", type: "WEB DESIGN / DEVELOPMENT", title: "NOVA STORE", link: "https://github.com/bekkaryadam/nova", desc: "A clean, modern shopping experience built around products and simplicity.", tags: ["React", "JavaScript", "UI/UX"], tone: "project-purple", symbol: "◈" },
  { number: "03", type: "WEB EXPERIENCE", title: "TRAVELGO", link: "https://github.com/Hassan-bikourrane/travelgo", desc: "A travel discovery concept celebrating the colors and places of Morocco.", tags: ["HTML", "CSS", "JavaScript"], tone: "project-orange", symbol: "⌁" }
];

const skills = ["Photoshop", "Illustrator", "InDesign", "HTML5", "CSS3", "JavaScript", "React", "Node.js", "MongoDB", "Figma"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  useReveal();
  const closeMenu = () => setMenuOpen(false);

  const goTo = (id) => {
    setActive(id);
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <SpaceBackground />
      <div className="space-noise" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={() => goTo("home")}>ADAM<span>.</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["home", "about", "skills", "projects", "contact"].map((item) =>
            <button key={item} className={active === item ? "nav-link active" : "nav-link"} onClick={() => goTo(item)}>{item}</button>
          )}
        </nav>
        <a className="nav-cta" href="mailto:bekkaryadam8@gmail.com">LET'S TALK <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot" /> AVAILABLE FOR NEW PROJECTS</div>
          <p className="eyebrow">HELLO, EARTHLING <span>✦</span></p>
          <h1>DESIGNING<br />BEYOND <em>LIMITS.</em></h1>
          <p className="hero-description">I'm <strong>Adam Bekkary</strong> — a graphic designer & web developer turning ideas into digital experiences that feel out of this world.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => goTo("projects")}>EXPLORE MY WORK <ArrowUpRight size={17} /></button>
            <button className="text-btn" onClick={() => goTo("contact")}>GET IN TOUCH <span>↗</span></button>
          </div>
          <div className="hero-socials">
            <span>FOLLOW MY ORBIT</span>
            <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={17} /></a>
          </div>
        </div>
        <div className="cosmos">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="planet planet-main"><div className="planet-ring" /><div className="planet-shade" /></div>
          <div className="planet planet-small" />
          <div className="moon" />
          <div className="floating-card card-top"><Sparkles size={15} /> CREATIVE MIND</div>
          <div className="floating-card card-bottom"><Code2 size={15} /> CODE THE FUTURE</div>
          <span className="star star-a">✦</span><span className="star star-b">✧</span><span className="star star-c">✦</span><span className="star star-d">✧</span>
          <div className="cosmos-caption">FIG. 001 — MY CREATIVE UNIVERSE</div>
        </div>
        <div className="scroll-hint"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-kicker"><span>01 / ABOUT ME</span><span>THE HUMAN BEHIND THE PIXELS</span></div>
        <div className="about-grid">
          <div>
            <figure className="portrait"><img src={photo} alt="Adam Bekkary" loading="lazy" /></figure>
            <h2>CURIOUS BY<br />NATURE. <em>CREATIVE</em><br />BY DESIGN.</h2>
          </div>
          <div className="about-text">
            <p className="lead">I love the space where visual creativity meets technology.</p>
            <p>From crafting visual identities to building responsive websites, I enjoy transforming a blank canvas into something meaningful. I’m always learning, experimenting and looking for the next challenge.</p>
            <div className="stats">
              <div><strong>02<span>+</span></strong><small>CREATIVE WORLDS</small></div>
              <div><strong>∞</strong><small>IDEAS TO EXPLORE</small></div>
              <div><strong>100<span>%</span></strong><small>CURIOUS</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <div className="section-kicker"><span>02 / MY TOOLKIT</span><span>TOOLS FOR THE MISSION</span></div>
        <div className="skills-heading"><Title3D sign="leo" lines={[["MY ", "SUPERPOWERS."]]} /><p>A mix of design thinking and development skills to bring ideas to life.</p></div>
        <div className="skill-cards">
          <article className="skill-card"><div className="skill-icon"><Palette /></div><span className="skill-index">01 — VISUAL</span><h3>Graphic Design</h3><p>Visual identities, layouts and digital artwork with a strong eye for detail.</p><div className="skill-tags"><span>Photoshop</span><span>Illustrator</span><span>InDesign</span></div></article>
          <article className="skill-card featured"><div className="skill-icon"><Code2 /></div><span className="skill-index">02 — DIGITAL</span><h3>Web Development</h3><p>Responsive and interactive websites, from clean interfaces to dynamic apps.</p><div className="skill-tags"><span>HTML / CSS</span><span>JavaScript</span><span>React</span></div></article>
          <article className="skill-card"><div className="skill-icon"><Globe2 /></div><span className="skill-index">03 — FULL STACK</span><h3>Building Ideas</h3><p>Exploring modern tools and technologies to create complete web experiences.</p><div className="skill-tags"><span>Node.js</span><span>MongoDB</span><span>Git</span></div></article>
        </div>
        <div className="tech-strip"><span>IN MY ORBIT</span><div>{skills.map(s => <b key={s}>{s}</b>)}</div></div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <div className="section-kicker"><span>03 / SELECTED MISSIONS</span><span>A FEW THINGS I'VE MADE</span></div>
        <div className="projects-title"><Title3D sign="scorpio" lines={[["WORK FROM"], ["", "ANOTHER WORLD."]]} /><p>Every project is a new planet to explore. Here are a few of my favorites.</p></div>
        <div className="project-list">
          {projects.map(p => <article className="project-row" key={p.number}>
            <div className={`project-art ${p.tone}`}><span className="project-number">{p.number} / 03</span><span className="project-symbol">{p.symbol}</span><span className="art-orbit" /></div>
            <div className="project-info"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="project-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>{p.link && <a className="project-link" href={p.link} target="_blank" rel="noreferrer"><Github size={15} /> VIEW ON GITHUB</a>}</div>
            {p.link ? <a className="project-arrow" href={p.link} target="_blank" rel="noreferrer" aria-label={`View ${p.title}`}><ArrowUpRight /></a> : <button className="project-arrow" aria-label={`View ${p.title}`} onClick={() => alert("Add your project link here.")}><ArrowUpRight /></button>}
          </article>)}
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-orb"><div /></div>
        <div className="section-kicker"><span>04 / TRANSMISSION</span><span>YOUR TURN TO SAY HELLO</span></div>
        <p className="eyebrow">HAVE A MISSION IN MIND?</p>
        <Title3D sign="orion" lines={[["LET'S MAKE"], ["SOMETHING ", "UNREAL."]]} />
        <p className="contact-copy">Have an idea, a project, or just want to connect? My inbox is always open.</p>
        <a className="primary-btn contact-btn" href="mailto:bekkaryadam8@gmail.com">SEND A TRANSMISSION <Mail size={17} /></a>
        <div className="contact-bottom"><span>BASED ON EARTH · MOROCCO</span><span>GOOD THINGS START WITH A HELLO.</span></div>
      </section>

      <footer><a className="brand" href="#home">ADAM<span>.</span></a><p>© 2026 ADAM BEKKARY. MADE WITH CURIOSITY <span>✦</span></p><button onClick={() => goTo("home")}>BACK TO TOP ↑</button></footer>
    </main>
  );
}

export default App;