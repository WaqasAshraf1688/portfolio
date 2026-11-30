"use client";
import { useEffect, useState } from "react";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

// Two ways to get in touch: send a message, or book a call (Calendly).
// The calendar only loads when its tab is opened, so the page stays fast.
export default function ContactTabs() {
  const [tab, setTab] = useState("message");
  const [calendarLoaded, setCalendarLoaded] = useState(false);

  // allow deep links like /#book to open the calendar directly
  useEffect(() => {
    const open = () => {
      if (window.location.hash === "#book") setTab("book");
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const calendlySrc = (() => {
    if (!site.calendly) return null;
    const u = new URL(site.calendly);
    u.searchParams.set("hide_gdpr_banner", "1");
    u.searchParams.set("background_color", "0d1117");
    u.searchParams.set("text_color", "e6edf3");
    u.searchParams.set("primary_color", "34d399");
    return u.toString();
  })();

  const tabs = [
    { id: "message", label: "Send a message", icon: "✉" },
    ...(calendlySrc ? [{ id: "book", label: "Book a 30-min call", icon: "📅" }] : []),
  ];

  return (
    <div id="book" className="scroll-mt-24">
      {tabs.length > 1 && (
      <div role="tablist" aria-label="Contact options" className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-line bg-ink p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              tab === t.id ? "bg-signal text-ink shadow" : "text-mute hover:bg-white/5 hover:text-white"
            }`}
          >
            <span aria-hidden="true">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>
      )}

      <div id="panel-message" role="tabpanel" hidden={tab !== "message"}>
        <ContactForm />
      </div>

      {calendlySrc && (
        <div id="panel-book" role="tabpanel" hidden={tab !== "book"}>
          {tab === "book" && (
            <div className="relative overflow-hidden rounded-xl border border-line bg-white">
              {!calendarLoaded && (
                <div className="absolute inset-0 grid place-items-center bg-panel text-sm text-mute">
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-signal/30 border-t-signal" />
                    Loading calendar…
                  </span>
                </div>
              )}
              <iframe
                src={calendlySrc}
                title="Book a 30-minute call with Muhammad Waqas Ashraf"
                className="block h-[700px] w-full"
                onLoad={() => setCalendarLoaded(true)}
              />
            </div>
          )}
          <p className="mt-3 text-center text-xs text-mute">
            Calendar not loading?{" "}
            <a href={site.calendly} target="_blank" rel="noreferrer" className="text-signal underline-offset-4 hover:underline">
              Open it on Calendly
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
