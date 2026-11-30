"use client";
import { useState } from "react";
import { site } from "@/data/site";

// Sends straight to your inbox through Web3Forms (https://web3forms.com).
// The access key is public by design — it only says which inbox to deliver to.
// If no key is set yet, the form falls back to opening the visitor's email app.
export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const botcheck = e.currentTarget.elements.botcheck?.checked;
    if (botcheck) return; // spam bot filled the hidden field

    if (!site.contactFormKey) {
      const subject = encodeURIComponent(`Project inquiry from ${f.name}`);
      const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.contactFormKey,
          subject: `New portfolio message from ${f.name}`,
          from_name: "Portfolio — waqas-ashraf.vercel.app",
          name: f.name,
          email: f.email,
          replyto: f.email,
          message: f.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "Something went wrong.");
      setStatus("sent");
      setF({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong.");
    }
  };

  const input =
    "w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm placeholder:text-mute/60 outline-none transition focus:border-signal/60 focus:ring-2 focus:ring-signal/20 disabled:opacity-60";

  if (status === "sent") {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center rounded-2xl border border-signal/30 bg-signal/[0.06] p-8 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-signal text-2xl text-ink">✓</span>
        <h3 className="mt-5 text-xl font-bold">Message sent!</h3>
        <p className="mt-2 max-w-xs text-sm text-mute">
          Thanks for reaching out. I’ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-lg border border-line px-4 py-2 text-sm font-semibold transition hover:border-white/30"
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={submit} className="space-y-4" noValidate={false}>
      {/* honeypot — hidden from people, bots tick it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Name</span>
          <input required disabled={sending} className={input} placeholder="Your name" value={f.name} onChange={set("name")} />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input required disabled={sending} type="email" className={input} placeholder="you@company.com" value={f.email} onChange={set("email")} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea
          required
          disabled={sending}
          rows={5}
          className={input}
          placeholder="Tell me about your project, timeline, and budget…"
          value={f.message}
          onChange={set("message")}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Couldn’t send your message: {error} Please try again, or email me at{" "}
          <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-ink transition hover:bg-emerald-300 disabled:cursor-wait disabled:opacity-80 sm:w-auto"
      >
        {sending ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
            Sending…
          </>
        ) : (
          "Send message →"
        )}
      </button>
    </form>
  );
}
