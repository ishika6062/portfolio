"use client";
import { useEffect, useState, useRef } from "react";
import { Moon, Sun, Download, Menu, X } from "lucide-react";
const links = ["Home", "About", "Experience", "Projects", "Contact"];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [atTop, setAtTop] = useState(true);
  const trigger = useRef(null);
  useEffect(() => {
    const update = () => {
      setAtTop(scrollY < 8);
      setActive(
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 2
          ? "Contact"
          : links
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top < 145,
              )
              .pop() || "Home",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  function toggle(event) {
    const root = document.documentElement;
    const change = () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.theme = root.dataset.theme;
      } catch {}
    };
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return change();
    const box = event.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--origin",
      box.left + box.width / 2 + "px " + (box.top + box.height / 2) + "px",
    );
    document.startViewTransition(change);
  }
  return (
    <header
      className={atTop && !open ? "at-top" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="progress" aria-hidden="true" />
      <div className="wrap flex items-center justify-between">
        <a
          className="logo"
          aria-label="Ishika Patel home"
          href="#Home"
          onClick={() => setOpen(false)}
        >
          IP<span>.</span>
        </a>
        <button
          className="mobile"
          ref={trigger}
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Navigation menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="menu" className={open ? "open" : ""}>
          {links.map((link) => (
            <a
              key={link}
              href={"#" + link}
              aria-current={active === link ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </nav>
        <div className="controls flex gap-4 items-center">
          <button
            className="theme"
            aria-label="Switch color theme"
            onClick={toggle}
          >
            <Sun size={21} />
            <Moon size={21} />
          </button>
          <a className="btn resume" href="/Ishika-Patel.pdf" download>
            Résumé <Download size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
