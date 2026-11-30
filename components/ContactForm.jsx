"use client";
import { useState } from "react";
import { site } from "@/data/site";

// No backend needed: the form opens the visitor's email app with
// everything pre-filled. Swap for Formspree/Resend later if you like.
export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm placeholder:text-mute/60 outline-none transition focus:border-signal/60 focus:ring-2 focus:ring-signal/20";

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Name</span>
          <input required className={input} placeholder="Your name" value={f.name} onChange={set("name")} />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input required type="email" className={input} placeholder="you@company.com" value={f.email} onChange={set("email")} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea
          required
          rows={5}
          className={input}
          placeholder="Tell me about your project, timeline, and budget…"
          value={f.message}
          onChange={set("message")}
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-ink transition hover:bg-emerald-300 sm:w-auto"
      >
        Send message →
      </button>
    </form>
  );
}
