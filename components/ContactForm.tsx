"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!name || !email.includes("@")) {
      setStatus("Add your name and a valid email so we can reply.");
      return;
    }
    // TODO: send `data` to Formspree, EmailJS or your own API route here.
    setStatus(`Thanks ${name}. The form is not connected to an inbox yet, so nothing was sent.`);
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label htmlFor="f-name">Name<input id="f-name" name="name" autoComplete="name" required /></label>
      <label htmlFor="f-email">Email<input id="f-email" name="email" type="email" autoComplete="email" required /></label>
      <label htmlFor="f-phone">Phone or WhatsApp<input id="f-phone" name="phone" type="tel" autoComplete="tel" /></label>
      <label htmlFor="f-company">Company<input id="f-company" name="company" autoComplete="organization" /></label>
      <label htmlFor="f-service">Service
        <select id="f-service" name="service">
          <option>Web development</option><option>Mobile app</option><option>SaaS or custom software</option>
          <option>ERP system</option><option>AI and automation</option><option>UI/UX design</option><option>Digital marketing</option>
        </select>
      </label>
      <label htmlFor="f-budget">Budget
        <select id="f-budget" name="budget">
          <option>Under $1,000</option><option>$1,000 – $5,000</option><option>$5,000 – $15,000</option><option>$15,000+</option>
        </select>
      </label>
      <label className="full" htmlFor="f-msg">Project details
        <textarea id="f-msg" name="message" placeholder="What are you building, and by when?" />
      </label>
      <button className="btn blue" type="submit">Send inquiry →</button>
      {status && <p className="status" role="status">{status}</p>}
    </form>
  );
}
