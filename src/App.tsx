import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { content, languages, ownerName, type Language } from "./content";
import arrow from "./assets/arrow.webp";
import brand from "./assets/brand.webp";
import chartIcon from "./assets/chart.webp";
import cssIcon from "./assets/css.webp";
import htmlIcon from "./assets/html.webp";
import javascriptIcon from "./assets/javascript.webp";
import meqaflix from "./assets/meqaflix.webp";
import reactIcon from "./assets/react.webp";
import tailwindIcon from "./assets/tailwind.webp";

const languageKey = "elvinalv-language";
const skills = [
  ["HTML5", htmlIcon],
  ["CSS3", cssIcon],
  ["JavaScript", javascriptIcon],
  ["React", reactIcon],
  ["Tailwind", tailwindIcon],
  ["TypeScript", null],
] as const;

function savedLanguage(): Language {
  try {
    return localStorage.getItem(languageKey) === "en" ? "en" : "az";
  } catch {
    return "az";
  }
}

export default function App() {
  const [language, setLanguage] = useState(savedLanguage);
  const headerRef = useRef<HTMLElement>(null);
  const text = content[language];

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const measureHeader = () => {
      root.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
    };
    const observer = new ResizeObserver(measureHeader);
    measureHeader();
    observer.observe(header);

    // Restore direct section links after React mounts and measures the header.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });

    return () => {
      observer.disconnect();
      root.style.removeProperty("--site-header-height");
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = text.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", text.description);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The switch remains usable when storage is unavailable.
    }
  }, [language, text.description, text.title]);

  return (
    <>
      <a className="skip-link" href="#main">{text.skip}</a>
      <div className="page-shell" id="home">
        <header className="panel site-header" ref={headerRef}>
          <nav className="navigation" aria-label={text.nav.label}>
            <a className="brand" href="#home">
              <img src={brand} width="36" height="36" alt="" />
              <span>Elvinalv<span className="accent">.dev</span></span>
            </a>
            <div className="language-switch" role="group" aria-label={text.nav.language}>
              {languages.map(({ code, name }) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-label={name}
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="nav-links">
              <a href="#home">{text.nav.home}</a>
              <a href="#projects">{text.nav.projects}</a>
              <a href="#about">{text.nav.about}</a>
              <a className="button nav-contact" href="#contact">{text.nav.contact}</a>
            </div>
          </nav>
        </header>

        <main id="main" className="sections" tabIndex={-1}>
          <section className="hero" aria-labelledby="main-title">
            <div className="panel hero-intro">
              <p className="availability">{text.hero.availability}</p>
              <h1 id="main-title">Front-end <span className="accent">{text.hero.role}</span></h1>
              <p className="hero-description">{text.hero.description}</p>
              <a className="button work-button" href="#projects">
                {text.hero.action}<img src={arrow} width="16" height="16" alt="" />
              </a>
            </div>
            <section className="panel profile" aria-labelledby="profile-title">
              <div className="profile-placeholder" aria-hidden="true" />
              <h2 id="profile-title">{ownerName}</h2>
            </section>
          </section>

          <section className="skills" aria-label={text.skills.label}>
            {skills.map(([name, icon]) => (
              <article key={name} className="panel skill">
                {icon ? (
                  <img src={icon} width="40" height="40" alt="" />
                ) : (
                  <span className="typescript-badge" aria-hidden="true">TS</span>
                )}
                <h2>{name}</h2>
                <p>{text.skills[name]}</p>
              </article>
            ))}
          </section>

          <section className="projects" id="projects" aria-label={text.nav.projects} tabIndex={-1}>
            <article className="panel project" id="meqaflix" aria-labelledby="meqaflix-title" tabIndex={-1}>
              <div className="project-top">
                <span className="project-icon" aria-hidden="true">▶</span>
                <span>{text.project.kind}</span>
              </div>
              <div className="project-preview">
                <img src={meqaflix} width="1600" height="796" alt={text.project.image} />
              </div>
              <h2 id="meqaflix-title">MeqaFlix</h2>
              <p>{text.project.description}</p>
              <div className="project-actions">
                <a className="button" href="https://meqaflix.vercel.app/" target="_blank" rel="noopener noreferrer">
                  Demo <span aria-hidden="true">↗</span>
                </a>
                <a className="button project-source" href="https://github.com/elvinalv/meqaflix" target="_blank" rel="noopener noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
            <article className="panel project">
              <div className="project-top"><img src={chartIcon} width="40" height="40" alt="" /></div>
              <div className="project-preview project-pending" aria-hidden="true"><span>···</span></div>
              <h2>{text.project.comingSoon}</h2>
              <p>{text.project.upcomingDescription}</p>
            </article>
          </section>

          <section className="panel about" id="about" aria-labelledby="about-title" tabIndex={-1}>
            <div className="about-content">
              <p className="section-label">{text.nav.about}</p>
              <h2 id="about-title">{text.about.title}</h2>
              <p className="about-introduction">{text.about.introduction}</p>
              <p>{text.about.currentProject}</p>
              <a className="about-action" href="#meqaflix">
                {text.about.action} <span aria-hidden="true">↑</span>
              </a>
            </div>
          </section>

          <section className="panel contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
            <h2 id="contact-title" className="section-label">{text.nav.contact}</h2>
            <dl className="contact-details">
              <div>
                <dt>{text.contact.phone}</dt>
                <dd>+994 00 000 00 00</dd>
              </div>
              <div>
                <dt>{text.contact.email}</dt>
                <dd>salam@example.com</dd>
              </div>
            </dl>
          </section>
        </main>

        <footer className="site-footer">
          <p>© Elvinalv.dev. {text.copyright}</p>
        </footer>
      </div>
    </>
  );
}
