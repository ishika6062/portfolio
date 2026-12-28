"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUp,
  CodeXml,
  Globe,
  Database,
  Terminal,
  ArrowRight,
  Mail,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { projects, email, github, jobs } from "./data";
import Art from "./Art";
const sections = ["Home", "Work", "About", "Skills", "Experience", "Contact"];
function Header() {
  const [active, set] = useState("Home"),
    [open, toggle] = useState(false);
  useEffect(() => {
    function update() {
      set(
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 3
          ? "Contact"
          : sections
              .filter(
                (s) =>
                  document.getElementById(s).getBoundingClientRect().top < 160,
              )
              .pop() || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  function theme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.theme = root.dataset.theme;
    } catch {}
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a className="logo" href="#Home" onClick={() => toggle(false)}>
          IP<span>.</span>
        </a>
        <nav className={open ? "open" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              href={"#" + s}
              aria-current={active === s ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button aria-label="Toggle color theme" onClick={theme}>
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <a className="btn resume" href="/Ishika-Patel.pdf" download>
            Resume <Download size={16} />
          </a>
          <button
            className="mobile"
            aria-label="Navigation menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Social() {
  return (
    <div className="social flex gap-6 items-center">
      <a href={github}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.4.7-4.1-1.5-4.1-1.5-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1 1.9 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6A4.6 4.6 0 0 1 5.5 8c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.3a12 12 0 0 1 6 0c2.4-1.6 3.4-1.3 3.4-1.3.6 1.7.2 3 .1 3.3a4.6 4.6 0 0 1 1.2 3.3c0 4.7-2.8 5.7-5.5 6 .5.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 0" />
        </svg>
        GitHub <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
function Work() {
  const dialog = useRef(null);
  const [index, select] = useState(0);
  const item = projects[index];
  return (
    <>
      <div className="grid md:grid-cols-2 gap-7">
        {projects.map((p, i) => (
          <article key={p.name} className={i ? "" : "md:col-span-2"}>
            <button
              className="card"
              onClick={() => {
                select(i);
                dialog.current.showModal();
              }}
            >
              <div className={"poster art" + i}>
                <img alt={i === 2 ? "Spatula Stories recipe instructions" : p.name + " homepage"} loading="lazy" src={"/" + i + ".webp"} />
              </div>
              <div className="flex justify-between items-center mt-5">
                <h3>{p.name}</h3>
                <ArrowUpRight />
              </div>
              <p>{p.intro}</p>
              <small>{p.tools}</small>
            </button>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="case"
        onClick={(e) => {
          if (e.target === dialog.currentTarget) dialog.current.close();
        }}
      >
        <div className="p-7 sm:p-10">
          <button
            className="float-right"
            aria-label="Close case study"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <h3 id="case">{item.name}</h3>
          <small>{item.tools}</small>
          <p>{item.body}</p>
          <Points items={item.features} />
          <a className="btn primary" href={item.url}>
            {index ? "View on GitHub" : "Visit Summer5"}
            <ArrowUpRight />
          </a>
        </div>
      </dialog>
    </>
  );
}
function Points({ items }) {
  return (
    <ul>
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}
function Contact() {
  const [status, set] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form));
    if (
      Object.values(data)
        .slice(0, 4)
        .some((v) => !v.trim())
    )
      return set("Please fill in each field.");
    set("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw Error();
      form.reset();
      set("Message sent. Thank you for getting in touch!");
    } catch {
      set(
        "Delivery unavailable. Please email me directly using the link above.",
      );
    }
  }
  return (
    <div className="split">
      <div>
        <h2>
          Let’s <em>talk.</em>
        </h2>
        <p>
          Have a project in mind or a role to discuss? Tell me what you’re
          building and where you need help.
        </p>
        <a
          className="inline-flex gap-2 items-center my-6"
          href={"mailto:" + email}
        >
          <Mail size={19} />
          {email}
        </a>
        <Social />
      </div>
      <form onSubmit={submit}>
        {["Name", "Email", "Subject", "Message"].map((label, i) => (
          <label key={label}>
            {label}
            {i === 3 ? (
              <textarea required name="message" rows="4" maxLength={5000} />
            ) : (
              <input
                required
                type={i === 1 ? "email" : "text"}
                name={label.toLowerCase()}
                maxLength={[100, 254, 150][i]}
              />
            )}
          </label>
        ))}
        <input hidden name="website" autoComplete="off" />
        <button className="btn primary" disabled={status === "Sending…"}>
          Send Message <ArrowRight />
        </button>
        <p role="status">{status}</p>
      </form>
    </div>
  );
}
function Section({ id, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0.72 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      {children}
    </motion.section>
  );
}
export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="wrap">
        <section id="Home">
          <div className="intro">
            <div className="label flex items-center gap-3">
              <i />
              Available for work
            </div>
            <h1>
              Ishika <em>Patel</em>
            </h1>
            <h2>Full-Stack Web Developer</h2>
            <p>
              I build storefronts and web apps that make everyday tasks feel
              simple, from finding the right product to checking out.
            </p>
            <div className="actions flex gap-3">
              <a className="btn primary" href="#Contact">
                Let’s Work Together <ArrowUpRight />
              </a>
              <a className="btn" href="#Work">
                Explore My Work <ArrowDown />
              </a>
            </div>
            <Social />
          </div>
          <Art />
        </section>
        <Section id="Work">
          <h2>
            Selected <em>work</em>
          </h2>
          <Work />
        </Section>
        <Section id="About">
          <div className="split">
            <h2>
              About <em>me</em>
            </h2>
            <div>
              <p>
                When I build a store, I think about both sides of the checkout.
                Can shoppers find what they need? Can the business organise its
                catalogue as it grows?
              </p>
              <p>
                My B.Tech. in Information and Communication Technology at Pandit
                Deendayal Energy University (2022–2026) gave me the technical
                foundation to build those systems. I’m now pursuing a Master of
                Marketing at the University of Auckland, studying how people
                make decisions about products.
              </p>
              <details>
                <summary>Certifications & achievements</summary>
                {[
                  "Google · Foundations of Digital Marketing and E-Commerce",
                  "Tally Account Package · ERP 9 with GST and TDS",
                  "NPTEL · Incubation & Entrepreneurship · 100/100",
                ].map((v, i) => (
                  <a
                    className="block my-4"
                    key={v}
                    href={
                      "https://drive.google.com/file/d/" +
                      [
                        "1Tz7KUt54owai_hpwPlYDMZ3VIljlkZMi",
                        "17C_ibvdNpMp-hewQ7FzuRyuYxaChqZSX",
                        "1NoUP5b9Ezm3P1ifcMr3kYQ8ZvMyXDF6T",
                      ][i] +
                      "/view"
                    }
                  >
                    {v} ↗
                  </a>
                ))}
              </details>
            </div>
          </div>
        </Section>
        <Section id="Skills">
          <h2>
            Technical <em>skills</em>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              [CodeXml, "Languages", "C C++ Python MATLAB JavaScript"],
              [Globe, "Web development", "Node.js Express.js React.js Shopify"],
              [Database, "Databases", "MongoDB MySQL"],
              [Terminal, "DevOps & tools", "Docker Git AWS"],
            ].map(([Icon, title, list]) => (
              <div key={title} className="skill">
                <Icon />
                <h4>{title}</h4>
                {list.split(" ").map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            ))}
          </div>
        </Section>
        <Section id="Experience">
          <h2>
            Work <em>experience</em>
          </h2>
          {jobs.map(([date, role, org, items]) => (
            <div className="split job" key={role}>
              <small>{date}</small>
              <div>
                <h3>{role}</h3>
                <strong>{org}</strong>
                <Points items={items} />
              </div>
            </div>
          ))}
        </Section>
        <Section id="Contact">
          <Contact />
        </Section>
      </main>
      <footer className="wrap flex justify-between">
        © Ishika Patel
        <a className="flex gap-2" href="#Home">
          Back to top <ArrowUp size={18} />
        </a>
      </footer>
    </MotionConfig>
  );
}
