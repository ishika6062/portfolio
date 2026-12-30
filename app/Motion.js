"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function pointerMotion() {
  const marker = /** @type {HTMLElement} */ (document.querySelector(".marker"));
  const buttons = Array.from(document.querySelectorAll(".btn"));
  let magnet, preview;
  function clearMagnet() {
    if (magnet) {
      magnet.style.removeProperty("translate");
      magnet = null;
    }
  }
  function clearPreview() {
    if (preview) {
      preview.style.removeProperty("transform");
      preview = null;
    }
    marker.classList.remove("view");
  }
  function reset() {
    document.documentElement.classList.remove("circle-cursor");
    clearMagnet();
    clearPreview();
    marker.classList.remove("visible", "pressed", "large");
  }
  function move(event) {
    if (
      event.pointerType !== "mouse" ||
      event.target.closest("input,textarea,select,[contenteditable]")
    )
      return reset();
    const x = event.clientX,
      y = event.clientY;
    marker.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    document.documentElement.classList.add("circle-cursor");
    marker.classList.add("visible");
    marker.classList.toggle(
      "large",
      !!event.target.closest(".cover,a,button,summary"),
    );
    const target = event.target.closest(".preview");
    if (target !== preview) {
      clearPreview();
      preview = target;
    }
    if (preview) {
      const rect = preview.getBoundingClientRect();
      const u = (x - rect.left) / rect.width - 0.5,
        v = (y - rect.top) / rect.height - 0.5;
      preview.style.transform = `perspective(1100px) rotateX(${-v * 6}deg) rotateY(${u * 6}deg) translate(${u * 10}px,${v * 9}px)`;
      marker.classList.add("view");
    }
    let next = null;
    if (event.target.closest(".cover")) {
      clearMagnet();
      return;
    }
    for (const button of buttons) {
      const rect = button.getBoundingClientRect();
      const dx = x - rect.left - rect.width / 2,
        dy = y - rect.top - rect.height / 2;
      if (
        button instanceof HTMLElement &&
        !button.matches(":disabled") &&
        Math.abs(dx) < rect.width / 2 + 20 &&
        Math.abs(dy) < rect.height / 2 + 18
      ) {
        next = button;
        button.style.translate = `${dx * 0.066}px ${dy * 0.13}px`;
        break;
      }
    }
    if (next !== magnet) {
      clearMagnet();
      magnet = next;
    }
  }
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  window.addEventListener("pointermove", move, options);
  document.documentElement.addEventListener("pointerleave", reset, options);
  window.addEventListener("blur", reset, options);
  window.addEventListener(
    "scroll",
    () => {
      clearPreview();
      clearMagnet();
    },
    options,
  );
  window.addEventListener(
    "pointerdown",
    () => marker.classList.add("pressed"),
    options,
  );
  window.addEventListener(
    "pointerup",
    () => marker.classList.remove("pressed"),
    options,
  );
  window.addEventListener("keydown", reset, options);
  return () => {
    controller.abort();
    reset();
  };
}

function scrollMotion() {
  const scrub = (trigger, start = "top 92%", end = "top 42%") => ({
    trigger,
    start,
    end,
    scrub: true,
  });
  gsap.fromTo(
    ".statement span",
    { "--fill": "0%" },
    {
      "--fill": "100%",
      stagger: 0.36,
      ease: "none",
      scrollTrigger: scrub(".statement", "top 90%", "bottom 43%"),
    },
  );
  gsap.to(".emblem", {
    rotation: 160,
    ease: "none",
    scrollTrigger: scrub("#About", "top bottom", "bottom top"),
  });
  gsap.from(".timeline-line", {
    scaleY: 0,
    transformOrigin: "top",
    ease: "none",
    scrollTrigger: scrub(".timeline", "top 79%", "bottom 46%"),
  });
  document.querySelectorAll(".job").forEach((job) => {
    gsap.from(job.querySelectorAll(".job-copy,.job-date"), {
      x: Math.min(28, window.innerWidth * 0.035),
      opacity: 0.88,
      stagger: 0.16,
      scrollTrigger: scrub(job, "top 92%", "top 63%"),
    });
  });
  gsap.from(".showcase-title", {
    xPercent: 9,
    scaleX: 0.88,
    transformOrigin: "left",
    scrollTrigger: scrub(".showcase-title"),
  });
  document.querySelectorAll(".project").forEach((project) => {
    gsap.from(project.querySelector(".frame"), {
      clipPath: "inset(0 0 55% 0)",
      ease: "power2.out",
      scrollTrigger: scrub(project, "top 96%", "top 53%"),
    });
    gsap.fromTo(
      project.querySelector(".shot"),
      { yPercent: 5 },
      {
        yPercent: -5,
        ease: "none",
        scrollTrigger: scrub(project, "top bottom", "bottom top"),
      },
    );
  });
  gsap.from(".closing svg", {
    rotation: -105,
    scale: 0.4,
    scrollTrigger: scrub(".closing"),
  });
}

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", scrollMotion);
    media.add(
      "(prefers-reduced-motion: no-preference) and (hover:hover) and (pointer:fine) and (not (any-pointer: coarse)) and (forced-colors: none)",
      pointerMotion,
    );
    const progress = /** @type {HTMLElement} */ (
      document.querySelector(".progress")
    );
    function update() {
      const range = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform =
        "scaleX(" +
        (range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0) +
        ")";
    }
    const observer = new ResizeObserver(() => {
      ScrollTrigger.refresh();
      update();
    });
    document
      .querySelectorAll("details, form")
      .forEach((node) => observer.observe(node));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      media.revert();
    };
  }, []);
  return (
    <div className="marker" aria-hidden="true">
      <span>View project ↗</span>
    </div>
  );
}
