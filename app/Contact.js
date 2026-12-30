"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { email, github, linkedin } from "./data";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (busy) return;
    const data = Object.fromEntries(new FormData(form));
    for (const key of ["name", "email", "subject", "message"]) {
      if (!String(data[key]).trim()) {
        setStatus("Please complete the " + key + " field.");
        form.elements.namedItem(key)?.focus();
        return;
      }
    }
    setBusy(true);
    setStatus("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 503) {
        setStatus(
          "The form is unavailable. Please email " + email + " directly.",
        );
        return;
      }
      if (response.status === 400) {
        setStatus("Check your email address and fill in all fields.");
        return;
      }
      if (response.status !== 202 || !(await response.json()).ok) throw Error();
      form.reset();
      setStatus("Thanks! Your message is queued for delivery.");
    } catch {
      setStatus(
        "Delivery is unconfirmed. Please email " + email + " directly.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="Contact">
      <p className="index">04 / Contact</p>
      <h2 className="closing">
        Let’s talk
        <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
      </h2>
      <div className="reach">
        <div>
          <p>
            Planning a storefront, building a web app or hiring a developer?
            Tell me what you need and when you’d like to start.
          </p>
          <a className="link" href={"mailto:" + email}>
            {email} <ArrowUpRight size={18} />
          </a>
          <div className="flex gap-5 mt-4">
            <a
              className="link"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={18} />
            </a>
            {linkedin && (
              <a
                className="link"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>
        <form
          onSubmit={send}
          onInput={() => {
            if (!busy && status) setStatus("");
          }}
        >
          <fieldset disabled={busy} className="grid sm:grid-cols-2 gap-7">
            <label>
              Name
              <input autoComplete="name" name="name" maxLength={100} required />
            </label>
            <label>
              Email
              <input
                name="email"
                autoComplete="email"
                type="email"
                pattern=".+@.+[.].+"
                maxLength={254}
                required
              />
            </label>
            <label className="sm:col-span-2">
              Subject
              <input name="subject" maxLength={150} required />
            </label>
            <label className="sm:col-span-2">
              Message
              <textarea name="message" maxLength={5000} rows={5} required />
            </label>
            <input hidden name="website" autoComplete="off" />
            <button
              type="submit"
              aria-busy={busy}
              className="btn primary justify-self-start"
            >
              {busy ? "Sending…" : "Send message"} <ArrowUpRight />
            </button>
          </fieldset>
          <p role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
