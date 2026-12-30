"use client";
import { useEffect, useRef } from "react";

// Outlines of Ishika and Patel from Instrument Serif, regular and italic.
import lettering from "./lettering.json";

function fit({ box, path }, x, y, width, height) {
  const [left, top, w, h] = box;
  return path.map(([op, ...coords]) => [
    op,
    ...coords.map((v, i) =>
      i % 2 ? y + ((v - top) * height) / h : x + ((v - left) * width) / w,
    ),
  ]);
}

export default function Name() {
  const heading = useRef(null);
  useEffect(() => {
    const node = heading.current;
    const canvas = node.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let paths, ink;
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    const desktop = matchMedia(
      "(hover:hover) and (pointer:fine) and (not (any-pointer:coarse))",
    );
    const root = document.documentElement;
    let alive = true,
      ready = false,
      visible = false,
      hover = false,
      frame = 0,
      start = 0,
      timer;
    let x = 0,
      y = 0,
      strength = 0,
      pop,
      accent,
      light;
    function stop() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      start = 0;
      hover = false;
      strength = 0;
    }
    function schedule() {
      clearTimeout(timer);
      if (visible && ready && motion.matches && !hover) {
        timer = setTimeout(() => {
          start = performance.now();
          request();
        }, 9000);
      }
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function layout() {
      if (!alive || !ready) return;
      stop();
      node.classList.remove("drawn");
      if (!motion.matches) return;
      const w = node.clientWidth,
        h = node.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 1.5, 1900 / w);
      const W = (canvas.width = Math.round(w * ratio));
      const H = (canvas.height = Math.round(h * ratio));
      const style = getComputedStyle(root);
      pop = style.getPropertyValue("--pop").trim();
      accent = style.getPropertyValue("--accent").trim();
      light = root.dataset.theme === "light";
      ink = style.getPropertyValue("--ink").trim();
      const stacked = matchMedia("(max-width:640px)").matches;
      const boxes = stacked
        ? [
            [0.01, 0.04, 0.88, 0.43],
            [0.19, 0.53, 0.8, 0.43],
          ]
        : [
            [0.005, 0.105, 0.49, 0.79],
            [0.536, 0.105, 0.459, 0.79],
          ];
      paths = lettering.map((word, i) => {
        const [x, y, width, height] = boxes[i];
        return fit(word, x * W, y * H, width * W, height * H);
      });
      ctx.lineWidth = ratio * 1.65;
      ctx.lineJoin = "round";
      draw(0, 0, 0);
      node.classList.add("drawn");
      schedule();
    }
    // Only bend outline points close to the active part of the wave.
    function draw(cx, cy, amount) {
      const W = canvas.width,
        H = canvas.height,
        radius = W * 0.17;
      const amplitude = amount * Math.min(H * 0.091, W * 0.035);
      const phase = (cy / H - 0.5) * 3;
      function bend(px, py) {
        const u = (px - cx) / radius;
        if (!amount || Math.abs(u) > 2) return py;
        return (
          py + amplitude * Math.exp(-u * u * 1.6) * Math.sin(u * 4 + phase)
        );
      }
      ctx.clearRect(0, 0, W, H);
      ctx.beginPath();
      for (const word of paths) {
        for (const [op, a, b, c, d] of word) {
          if (op === 0) ctx.moveTo(a, bend(a, b));
          else if (op === 1) ctx.lineTo(a, bend(a, b));
          else if (op === 2) ctx.quadraticCurveTo(a, bend(a, b), c, bend(c, d));
          else ctx.closePath();
        }
      }
      ctx.fillStyle = ink;
      if (light) {
        ctx.strokeStyle = ink;
        ctx.stroke();
      }
      ctx.fill();
      if (!amount) return;
      const r = radius * (0.45 + 0.65 * amount);
      const wash = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      wash.addColorStop(0, pop);
      wash.addColorStop(0.32, light ? pop : accent);
      wash.addColorStop(0.74, light ? pop : accent);
      wash.addColorStop(1, "transparent");
      ctx.save();
      ctx.clip();
      ctx.globalAlpha = amount;
      ctx.fillStyle = wash;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    }
    function paint(now) {
      frame = 0;
      const W = canvas.width,
        H = canvas.height;
      const t = start ? Math.min(1, Math.max(0, (now - start) / 2100)) : 0;
      if (t === 1) {
        start = 0;
        schedule();
      }
      strength += ((hover ? 1 : 0) - strength) * 0.17;
      const amount = start ? Math.sin(t * Math.PI) * 0.76 : strength;

      if (!start && !hover && strength < 0.006) {
        draw(0, 0, 0);
        return;
      }
      const cx = start ? W * (t * 1.48 - 0.24) : x,
        cy = start ? H * (H > W * 0.5 ? 0.22 + t * 0.56 : 0.5) : y;
      draw(cx, cy, amount);
      if (start || !hover || strength < 0.999) request();
    }
    function move(e) {
      if (
        !ready ||
        !motion.matches ||
        !desktop.matches ||
        e.pointerType !== "mouse"
      )
        return;
      const box = canvas.getBoundingClientRect();
      x = ((e.clientX - box.left) * canvas.width) / box.width;
      y = ((e.clientY - box.top) * canvas.height) / box.height;
      hover = true;
      clearTimeout(timer);
      start = 0;
      request();
    }
    function leave() {
      if (hover) {
        hover = false;
        request();
        schedule();
      }
    }
    const resize = new ResizeObserver(layout);
    resize.observe(node);
    const theme = new MutationObserver(layout);
    theme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else {
        stop();
        if (paths) draw(0, 0, 0);
      }
    });
    observer.observe(node);
    motion.addEventListener("change", layout);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    ready = true;
    layout();
    return () => {
      alive = false;
      stop();
      resize.disconnect();
      theme.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", layout);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <h1 ref={heading} className="cover" aria-label="Ishika Patel">
      <span>
        Ishika <em>Patel</em>
      </span>
      <canvas aria-hidden="true" />
    </h1>
  );
}
