import { ArrowDown, ArrowUpRight, ArrowUp } from "lucide-react";
import Header from "./Header";
import Art from "./Art";
import Contact from "./Contact";
import { jobs, projects } from "./data";

function Hero() {
  return (
    <section id="Home" tabIndex={-1}>
      <div className="intro">
        <div className="availability">Available for work</div>
        <h1 aria-label="Ishika Patel">
          Ishika
          <br />
          Patel<span>.</span>
        </h1>
        <p className="title">Full-Stack Web Developer</p>
        <p>
          I build online stores and web apps that make it easier to find, buy
          and exchange products.
        </p>
        <div className="actions flex flex-wrap gap-3">
          <a className="btn primary" href="#Projects">
            Explore my work <ArrowDown />
          </a>
          <a className="btn" href="#Contact">
            Let’s work together <ArrowUpRight />
          </a>
        </div>
      </div>
      <Art />
    </section>
  );
}

function About() {
  return (
    <section id="About" className="split">
      <h2>About me</h2>
      <div>
        <p className="lead">
          I like figuring out what makes a website easy to use on both sides of
          the screen.
        </p>
        <p>
          For a shopper, that might mean filtering a catalogue by material and
          price. For the person running a clothing exchange, it might mean
          reviewing a new listing before it goes live. I enjoy building both
          parts.
        </p>
        <p>
          I earned my B.Tech. in Information and Communication Technology at
          Pandit Deendayal Energy University (2022–2026). I’m now pursuing a
          Master of Marketing at the University of Auckland, where I study how
          people choose products.
        </p>
        <a href="#Projects" className="link mt-6">
          See those projects <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="Experience">
      <h2>Experience</h2>
      {jobs.map(({ date, role, company, points }) => (
        <article
          className="job split"
          key={company}
          aria-label={role + " at " + company}
        >
          <div>
            <p>{date}</p>
            <h3>{company}</h3>
          </div>
          <div>
            <h4>{role}</h4>
            <ul>
              {points.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}

function Projects() {
  return (
    <section id="Projects">
      <h2>Selected projects</h2>
      {projects.map((project) => (
        <article key={project.name} className="project">
          <a
            className="preview"
            aria-label={
              project.action + " · " + project.name + " (opens in new tab)"
            }
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              width="1440"
              height="900"
              loading="lazy"
              src={project.image}
              alt={project.alt}
            />
          </a>
          <div>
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
