import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./styles.css";

const email = "issamaitcheikhahmed@gmail.com";
type Preview = { src: string; alt: string; label: string };
type Project = {
  id: string;
  title: string;
  role: string;
  description: string;
  stack: string[];
  images: Preview[];
  href?: string;
  linkLabel?: string;
};
const projects: Project[] = [
  {
    id: "heydino",
    title: "HeyDino",
    role: "Co-founder · Aug 2026–present",
    description:
      "A booking product built from idea to launch. I work across product direction, the React frontend, Node.js backend and AWS infrastructure.",
    stack: ["React", "Node.js", "AWS"],
    href: "https://heydino.nl",
    linkLabel: "Visit HeyDino",
    images: [
      {
        src: "/projects/heydino-dashboard.webp",
        alt: "HeyDino booking dashboard showing arrivals, departures and upcoming reservations.",
        label: "Booking dashboard",
      },
      {
        src: "/projects/heydino-booking.webp",
        alt: "HeyDino mobile booking flow with dates, guests and accommodation selection.",
        label: "Mobile booking flow",
      },
    ],
  },
  {
    id: "cashera",
    title: "Dino Cashera",
    role: "Restaurant POS · In development",
    description:
      "A desktop point-of-sale system for restaurants. Menu management, table orders, kitchen tickets, payments and reporting, backed by an ASP.NET Core API.",
    stack: ["C#", "Avalonia", "ASP.NET Core", "MySQL"],
    images: [],
  },
  {
    id: "rubric",
    title: "Rubric Evaluation System",
    role: "HoGent team project · Apr–Jun 2025",
    description:
      "Making evaluations easier to manage. I contributed to the React interface, backend logic and team coordination across the evaluation workflow.",
    stack: ["React", "TypeScript", ".NET Core", "Entity Framework"],
    images: [
      {
        src: "/projects/rubric-evaluation.webp",
        alt: "Rubric evaluation interface with assessment criteria, score selectors and written feedback.",
        label: "Evaluation workflow",
      },
      {
        src: "/projects/rubric-criteria.webp",
        alt: "Rubric application showing the criteria used to assess a project.",
        label: "Assessment criteria",
      },
    ],
  },
  {
    id: "forcebit",
    title: "Real-time sensor monitoring",
    role: "Forcebit internship · Feb–May 2025",
    description:
      "A desktop application for live sensor data. My contribution covered the PyQt5 interface, Python concurrency and Raspberry Pi integration.",
    stack: ["Python", "PyQt5", "Raspberry Pi"],
    href: "https://www.forcebit.eu",
    linkLabel: "About Forcebit",
    images: [
      {
        src: "/projects/forcebit-monitoring.webp",
        alt: "Forcebit acquisition application displaying two live sensor measurement graphs and device controls.",
        label: "Sensor acquisition interface",
      },
    ],
  },
];

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {down ? "↓" : "↗"}
    </span>
  );
}

function Gallery({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const dialog = ref.current!;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
      previousFocus?.focus();
    };
  }, []);
  const image = project.images[index];
  return (
    <dialog
      ref={ref}
      className="gallery"
      aria-labelledby="gallery-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="gallery-shell">
        <header className="gallery-heading">
          <div>
            <p className="eyebrow">
              A closer look / {index + 1} of {project.images.length}
            </p>
            <h2 id="gallery-title">{project.title}</h2>
          </div>
          <button
            autoFocus
            className="close-button"
            onClick={onClose}
            aria-label="Close project preview"
          >
            ×
          </button>
        </header>
        <div className="gallery-image">
          <img src={image.src} alt={image.alt} />
        </div>
        <div className="gallery-footer">
          <p>{image.label}</p>
          {project.images.length > 1 && (
            <div className="gallery-controls">
              <button
                onClick={() =>
                  setIndex(
                    (index + project.images.length - 1) % project.images.length,
                  )
                }
                aria-label="Previous screenshot"
              >
                ←
              </button>
              <button
                onClick={() => setIndex((index + 1) % project.images.length)}
                aria-label="Next screenshot"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: (p: Project) => void;
}) {
  return (
    <article className={`project project-${project.id}`}>
      {project.images.length ? (
        <button
          className="project-preview"
          aria-label={`Enlarge ${project.title} screenshots`}
          onClick={() => onPreview(project)}
        >
          <img
            className="project-cover"
            src={project.images[0].src}
            alt={project.images[0].alt}
            loading="lazy"
            width="1480"
            height="950"
          />
          {project.id === "heydino" && (
            <img
              className="booking-phone"
              src={project.images[1].src}
              alt="HeyDino mobile booking preview"
              loading="lazy"
              width="780"
              height="1688"
            />
          )}
          <span className="preview-hint">
            Take a closer look <span aria-hidden="true">↗</span>
          </span>
        </button>
      ) : (
        <div
          className="project-preview cashera-cover"
          role="img"
          aria-label="Dino Cashera restaurant point-of-sale project, currently in development."
        >
          <span className="eyebrow development-label">
            <i /> In development
          </span>
          <div>
            <span className="cashera-symbol" aria-hidden="true">
              d.
            </span>
            <p>Dino Cashera</p>
            <span>
              Built for the rhythm
              <br />
              of a restaurant.
            </span>
          </div>
          <span className="cashera-bottom eyebrow">
            Desktop POS / C# + .NET
          </span>
        </div>
      )}
      <div className="project-content">
        <p className="eyebrow project-role">{project.role}</p>
        <div className="project-title-row">
          <h3>{project.title}</h3>
          {project.href && (
            <a
              className="project-link"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.linkLabel} (opens in a new tab)`}
            >
              <Arrow />
            </a>
          )}
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="stack" aria-label="Technologies">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function App() {
  const [preview, setPreview] = useState<Project | null>(null);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-shell">
        <header className="site-header">
          <a className="brand" href="#" aria-label="Aissam, back to top">
            Aissam<span>.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main id="main">
          <section className="hero" aria-labelledby="hero-title">
            <p className="eyebrow">
              Full-stack developer{" "}
              <span className="hero-location">/ Antwerp, Belgium</span>
            </p>
            <h1 id="hero-title">
              Useful software.
              <br />
              <span>A human touch.</span>
            </h1>
            <p className="hero-intro">
              I’m Aissam Ait Cheikh Ahmed. I build web apps, APIs and desktop
              tools—from the first interface to the systems behind it.
            </p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${email}`}>
                Let’s talk <Arrow />
              </a>
              <a className="text-link" href="#work">
                Explore selected work <Arrow down />
              </a>
            </div>
          </section>
          <section
            className="work section"
            id="work"
            aria-labelledby="work-title"
          >
            <div className="section-heading">
              <h2 id="work-title">Selected work</h2>
              <p className="eyebrow">01—04 / Ideas into interfaces</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPreview={setPreview}
                />
              ))}
            </div>
          </section>
          <section
            className="about section"
            id="about"
            aria-labelledby="about-title"
          >
            <h2 id="about-title">Across the stack.</h2>
            <div className="about-content">
              <p>
                My work spans frontend interfaces, backend APIs and desktop
                applications. At Fluwsy, I grew from React development into
                Node.js, AWS deployment and app maintenance.
              </p>
              <p>
                Based in Antwerp, I’m open to frontend, backend and full-stack
                developer roles. I like turning practical problems into software
                that feels clear and works well.
              </p>
              <div className="skill-groups">
                <div>
                  <p className="eyebrow">Interfaces</p>
                  <p>React · TypeScript · Avalonia</p>
                </div>
                <div>
                  <p className="eyebrow">Behind the scenes</p>
                  <p>C# · ASP.NET Core · Node.js · Spring Boot</p>
                </div>
                <div>
                  <p className="eyebrow">Data & delivery</p>
                  <p>AWS · Docker · Git · SQL Server · MySQL · MongoDB</p>
                </div>
              </div>
            </div>
          </section>
          <section
            className="experience section"
            aria-labelledby="experience-title"
          >
            <h2 id="experience-title">The path so far.</h2>
            <div className="timeline">
              {[
                [
                  "Feb 2025–Apr 2026",
                  "Fluwsy",
                  "React & Node.js developer",
                  "Student job · Hospitality platform development, AWS deployment and application maintenance.",
                ],
                [
                  "Feb–May 2025",
                  "Forcebit",
                  "Software engineering intern",
                  "Desktop monitoring, Python concurrency and Raspberry Pi integration.",
                ],
                [
                  "Sep 2023–Jun 2025",
                  "HoGent",
                  "Associate Degree in Programming",
                  "120 ECTS · Software engineering, web development, databases, team projects and mobile development.",
                ],
              ].map(([date, company, role, description]) => (
                <article className="timeline-item" key={company}>
                  <p className="eyebrow">{date}</p>
                  <div>
                    <h3>
                      {company} <span>/ {role}</span>
                    </h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section
            className="contact"
            id="contact"
            aria-labelledby="contact-title"
          >
            <p className="eyebrow">Have something in mind?</p>
            <h2 id="contact-title">
              Let’s make
              <br className="mobile-break" /> something useful.
            </h2>
            <p>Have a role or project in mind? I’d love to hear about it.</p>
            <a className="email-link" href={`mailto:${email}`}>
              {email}
              <Arrow />
            </a>
          </section>
        </main>
        <footer className="site-footer">
          <div>
            <p>Aissam Ait Cheikh Ahmed</p>
            <span>Antwerp, Belgium</span>
          </div>
          <div className="footer-links">
            <a href="/aissam-cv.pdf" target="_blank" rel="noreferrer">
              CV in English <Arrow />
            </a>
            <a
              href="https://github.com/aissamaitcheikhahmed"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Arrow />
            </a>
            <a href="#" aria-label="Back to top">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
      {preview && (
        <Gallery project={preview} onClose={() => setPreview(null)} />
      )}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
