import { ArrowDown, ArrowUpRight, ArrowUp } from "lucide-react";

import Header from "./Header";
import Motion from "./Motion";
import Name from "./Name";
import Contact from "./Contact";
import { jobs, projects } from "./data";

function Hero() {
  return (
    <section id="Home" tabIndex={-1}>
      <div className="poster">
        <div className="ridge" aria-hidden="true" />
        <p className="availability">Available for work</p>
        <Name />
        <p className="title">Full-Stack Web Developer</p>
        <p className="intro">
          I build online stores and web apps that make it easier to find, buy
          and exchange products.
        </p>
        <div className="actions flex gap-3">
          <a className="btn primary" href="#Projects">
            Explore my work <ArrowDown />
          </a>
          <a className="btn" href="#Contact">
            Let’s work together <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="folio">
        <a className="scroll" href="#About">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <span>Portfolio &nbsp; / &nbsp; 2026</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="About">
      <h2 className="index">01 / About me</h2>
      <p className="statement">
        <span>I build for the person </span>
        <span>using the site and the </span>
        <span>people running it.</span>
      </p>
      <div className="notes">
        <span className="emblem" aria-hidden="true">
          “
        </span>
        <p>
          For a shopper, that might mean filtering a catalogue by material and
          price. For someone running a clothing exchange, it means reviewing a
          new listing before it goes live. I enjoy building both parts.
        </p>
        <div>
          <p>
            I earned my B.Tech. in Information and Communication Technology at
            Pandit Deendayal Energy University (2022–2026). I’m now pursuing a
            Master of Marketing at the University of Auckland, where I study how
            people choose products.
          </p>
          <a className="link mt-6" href="#Projects">
            See those projects <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="Experience">
      <p className="index">02 / Experience</p>
      <h2>Where I’ve worked</h2>
      <div className="timeline">
        <div className="timeline-line" aria-hidden="true" />
        {jobs.map(({ date, company, role, points }) => (
          <article key={company} className="job">
            <p className="job-date">{date}</p>
            <div className="job-copy">
              <h3>{role}</h3>
              <p className="org">{company}</p>
              <p>{points[0]}</p>
              <details>
                <summary>
                  More about this role
                  <span className="sr-only"> at {company}</span>
                </summary>
                <ul>
                  {points.slice(1).map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="Projects">
      <p className="index">03 / Projects</p>
      <h2 className="showcase-title">
        Selected projects<span>.</span>
      </h2>
      {projects.map((project, i) => (
        <article key={project.name} className="project">
          <div className="frame">
            <span className="plate">
              FIG. 0{i + 1} / {project.name}
            </span>
            <a
              className="preview"
              aria-label={
                project.action + " · " + project.name + " (opens in new tab)"
              }
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="shot">
                <img
                  width="1440"
                  height="900"
                  loading="lazy"
                  src={project.image}
                  alt={project.alt}
                />
              </div>
            </a>
          </div>
          <div className="story">
            <p className="date">{project.date}</p>
            <h3>{project.name}</h3>
            <p>{project.intro}</p>
            <details>
              <summary>
                Case study<span className="sr-only"> for {project.name}</span>
              </summary>
              <p>{project.body}</p>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </details>
            <a
              className="link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.action}
              <span className="sr-only">
                {" "}
                · {project.name} (opens in new tab)
              </span>
              <ArrowUpRight size={19} />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
export default function Page() {
  return (
    <>
      <a className="skip" href="#Home">
        Skip to content
      </a>
      <Header />
      <Motion />
      <main className="wrap">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="wrap flex justify-between">
        © Ishika Patel
        <a href="#Home" className="link">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}
