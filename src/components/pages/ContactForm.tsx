"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { CONTACT_PAGE, FOUNDER } from "@/constants/pages";

const field =
  "block w-full rounded-control border border-line-strong bg-white px-3 text-body text-ink placeholder:text-slate transition-colors focus:border-brand focus:outline-2 focus:outline-offset-0 focus:outline-brand/25";
const label = "mb-1.5 block text-sm font-medium text-ink-2";

/**
 * There's no email backend yet, so submitting composes the message and opens the visitor's email
 * app addressed to the founder (mailto:). Swap `send` for an API call (Resend, Formspree, ...) later
 * without touching the markup.
 */
export default function ContactForm() {
  const { topics, submit, hint } = CONTACT_PAGE.form;
  const [status, setStatus] = useState("");

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const company = get("company");
    const subject = `[${get("topic")}] ${get("name")}${company ? ` (${company})` : ""}`;
    const body = `${get("message")}\n\n—\n${get("name")}\n${get("email")}${company ? `\n${company}` : ""}`;
    window.location.href = `mailto:${FOUNDER.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with the message ready. If it doesn't, write to ${FOUNDER.email}.`);
  };

  return (
    <form onSubmit={send} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className={label}>Full name</label>
        <input id="cf-name" name="name" required autoComplete="name" className={`${field} h-11`} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>Work email</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={`${field} h-11`} />
      </div>
      <div>
        <label htmlFor="cf-company" className={label}>
          Company <span className="font-normal text-slate">(optional)</span>
        </label>
        <input id="cf-company" name="company" autoComplete="organization" className={`${field} h-11`} />
      </div>
      <div>
        <label htmlFor="cf-topic" className={label}>Topic</label>
        <select id="cf-topic" name="topic" required defaultValue={topics[0]} className={`${field} h-11 pr-8`}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>Message</label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={6}
          placeholder="What are you testing, and what do you need from us?"
          className={`${field} min-h-36 resize-y py-2.5`}
        />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-control border border-btn-line bg-btn px-4 text-sm font-medium text-night-ink transition-[background-color,scale] duration-(--duration-fast) ease-out hover:bg-black active:scale-[0.98] md:h-9"
        >
          {submit}
          <Send size={14} aria-hidden />
        </button>
        <p className="text-sm text-slate">{hint}</p>
      </div>
      <p aria-live="polite" className="text-sm text-ink-2 sm:col-span-2">
        {status}
      </p>
    </form>
  );
}
