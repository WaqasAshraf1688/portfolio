import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import {
  site,
  highlight,
  clients,
  projects,
  moreWork,
  experience,
  services,
  stack,
  securityChecklist,
  education,
  training,
} from "@/data/site";

const nav = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Services", "#services"],
  ["Stack", "#stack"],
  ["About", "#about"],
];

function SectionLabel({ n, children }) {
  return (
    <p className="mb-3 font-mono text-xs tracking-widest text-signal uppercase">
      <span className="text-mute">{n} /</span> {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* ── NAV ─────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-mono text-sm font-semibold">
            <span className="text-signal">~/</span>
            {site.shortName.toLowerCase()}
          </a>
          <div className="flex items-center gap-1 sm:gap-6">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="hidden text-sm text-mute transition hover:text-white sm:block">
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-md border border-signal/40 bg-signal/10 px-3.5 py-1.5 text-sm font-medium text-signal transition hover:bg-signal/20"
            >
              Hire me
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* ── HERO ─────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-signal/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-5">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 px-3 py-1 text-xs text-mute">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Available for full-time & freelance · Remote
            </div>

            <p className="cursor mb-4 font-mono text-sm text-mute">
              <span className="text-signal">$</span> whoami
            </p>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {site.name}
            </h1>
            <p className="mt-5 max-w-3xl text-2xl font-medium text-balance text-white/90 sm:text-3xl">
              {site.tagline.split("secure")[0]}
              <span className="bg-gradient-to-r from-signal to-cyan-300 bg-clip-text text-transparent">secure</span>
              {site.tagline.split("secure")[1]}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{site.intro}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-ink transition hover:bg-emerald-300"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-line px-5 py-3 text-sm font-semibold transition hover:border-white/30"
              >
                Get in touch
              </a>
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold transition hover:border-white/30"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
                  </svg>
                  Download CV
                </a>
              )}
              <div className="ml-1 flex gap-1">
                <a href={site.github} aria-label="GitHub" target="_blank" rel="noreferrer" className="rounded-md p-2.5 text-mute transition hover:bg-white/5 hover:text-white">
                  <Icon name="github" />
                </a>
                <a href={site.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="rounded-md p-2.5 text-mute transition hover:bg-white/5 hover:text-white">
                  <Icon name="linkedin" />
                </a>
              </div>
            </div>

            <div className="mt-14 inline-flex items-center gap-4 rounded-2xl border border-line bg-panel/80 px-6 py-4">
              <span className="text-4xl font-bold text-signal sm:text-5xl">{highlight.value}</span>
              <span className="max-w-[9rem] text-sm leading-snug text-mute">{highlight.label}</span>
            </div>
          </div>
        </section>

        {/* ── TRUSTED BY ───────────────────────────────── */}
        <section aria-labelledby="trusted-title" className="relative border-t border-line py-20">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-gradient-to-b from-signal/[0.06] to-transparent" />
          <div className="relative mx-auto max-w-7xl px-5 text-center">
            <Reveal>
              <h2 id="trusted-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
                Trusted by teams, proven in production.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-mute">
                {highlight.value} {highlight.label} for startups, agencies and product companies since 2018.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="mt-12 flex flex-wrap items-start justify-center gap-6 rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-[#121821] to-panel px-6 py-10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] sm:px-10 xl:flex-nowrap xl:rounded-full">
                {clients.map((c) => (
                  <li key={c.name} title={c.name} className="group">
                    {c.logo && c.shape === "wide" ? (
                      <span
                        className="flex h-14 items-center rounded-2xl px-4 shadow-lg ring-1 ring-white/10 transition group-hover:-translate-y-1"
                        style={{ background: c.bg }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.logo} alt={`${c.name} logo`} className="h-7 w-auto max-w-[150px] object-contain" loading="lazy" />
                      </span>
                    ) : c.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.logo}
                        alt={`${c.name} logo`}
                        loading="lazy"
                        className="h-14 w-14 rounded-2xl object-cover shadow-lg ring-1 ring-white/10 transition group-hover:-translate-y-1"
                      />
                    ) : (
                      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-signal to-cyan-500 text-2xl font-bold text-ink shadow-lg transition group-hover:-translate-y-1">
                        {c.name[0].toUpperCase()}
                      </span>
                    )}
                                      </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ── WORK ─────────────────────────────────────── */}
        <section id="work" className="scroll-mt-20 border-t border-line py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionLabel n="01">Selected work</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Production apps, real users.</h2>
            </Reveal>

            <div className="mt-14 space-y-8">
              {projects.map((p, i) => (
                <Reveal key={p.name} delay={60}>
                  <article className="group relative overflow-hidden rounded-2xl border border-line bg-panel p-6 transition hover:border-white/15 sm:p-10">
                    <div className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${p.accent} opacity-60 blur-3xl transition group-hover:opacity-100`} />
                    <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                      <div>
                        <p className="font-mono text-xs text-mute">
                          {String(i + 1).padStart(2, "0")} · {p.kind}
                        </p>
                        <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{p.name}</h3>
                        <p className="mt-4 leading-relaxed text-white/80">{p.summary}</p>
                        <p className="mt-4 text-sm leading-relaxed text-mute">
                          <span className="font-semibold text-white/90">My role: </span>
                          {p.role}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {p.stack.map((t) => (
                            <span key={t} className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-xs text-mute">
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                          {p.live && (
                            <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-white/85">
                              Live site <Icon name="arrow" className="h-4 w-4" />
                            </a>
                          )}
                          {p.code && (
                            <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-4 py-2 text-sm font-semibold transition hover:border-white/30">
                              <Icon name="github" className="h-4 w-4" /> Code
                            </a>
                          )}
                        </div>
                      </div>
                      <ul className="space-y-3 self-center rounded-xl border border-line bg-ink/70 p-5 font-mono text-sm">
                        <li className="text-xs text-mute">// highlights</li>
                        {p.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-white/85">
                            <span className="text-signal">→</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12">
              <p className="mb-4 font-mono text-xs tracking-widest text-mute uppercase">More client websites</p>
              <div className="grid gap-4 sm:grid-cols-3">
                {moreWork.map((w) => (
                  <div key={w.name} className="rounded-xl border border-line bg-panel p-5 transition hover:border-white/15">
                    <p className="font-semibold">{w.name}</p>
                    <p className="mt-1 text-sm text-mute">{w.kind}</p>
                    <p className="mt-3 font-mono text-xs text-signal/80">{w.stack}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── EXPERIENCE ───────────────────────────────── */}
        <section id="experience" className="scroll-mt-20 border-t border-line py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionLabel n="02">Experience</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">8+ years, intern to full stack.</h2>
            </Reveal>
            <ol className="relative mt-14 border-l border-line pl-8 sm:ml-2">
              {experience.map((e, i) => (
                <Reveal as="li" key={e.role + e.period} delay={i * 50} className="relative pb-12 last:pb-0">
                  <span
                    className={`absolute top-1.5 -left-[37px] h-2.5 w-2.5 rounded-full ring-4 ring-ink ${i === 0 ? "bg-signal" : "bg-line"}`}
                  />
                  <div className="grid gap-2 sm:grid-cols-[200px_1fr] sm:gap-8">
                    <div>
                      <p className="font-mono text-xs text-mute">{e.period}</p>
                      <p className="mt-1 text-xs text-mute/70">{e.type}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold">
                        {e.role} <span className="text-mute">·</span> <span className="text-signal">{e.company}</span>
                      </h3>
                      <ul className="mt-3 space-y-1.5">
                        {e.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-mute">
                            <span className="text-signal/70">–</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────────────── */}
        <section id="services" className="scroll-mt-20 border-t border-line py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionLabel n="03">Services</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How I can help.</h2>
            </Reveal>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 60} className="bg-panel p-7 transition hover:bg-[#10161e]">
                  <div className="mb-5 inline-flex rounded-lg border border-signal/25 bg-signal/10 p-2.5 text-signal">
                    <Icon name={s.icon} />
                  </div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
                </Reveal>
              ))}
            </div>

            {/* security checklist */}
            <Reveal className="mt-10 rounded-2xl border border-signal/20 bg-gradient-to-br from-signal/[0.07] to-transparent p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
                <div>
                  <h3 className="text-xl font-bold sm:text-2xl">“It works” isn’t the same as “it’s safe.”</h3>
                  <p className="mt-3 text-mute">
                    I use AI tools every day — and review every line before it ships. Every project I deliver follows this checklist.
                  </p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {securityChecklist.map((c) => (
                    <li key={c} className="flex gap-3 text-sm text-white/85">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── STACK ────────────────────────────────────── */}
        <section id="stack" className="scroll-mt-20 border-t border-line py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionLabel n="04">Tech stack</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Tools I ship with.</h2>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(stack).map(([group, items], i) => (
                <Reveal key={group} delay={i * 70} className="rounded-2xl border border-line bg-panel p-6">
                  <p className="font-mono text-xs tracking-widest text-mute uppercase">{group}</p>
                  <ul className="mt-5 space-y-2.5">
                    {items.map((t) => (
                      <li key={t} className="flex items-center gap-2.5 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ────────────────────────────────────── */}
        <section id="about" className="scroll-mt-20 border-t border-line py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <SectionLabel n="05">About</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From Figma to production.</h2>
            </Reveal>
            <div>
              <Reveal delay={80} className="space-y-5 text-lg leading-relaxed text-mute">
                <p>
                  I’m a full stack developer based in Lahore, currently building at{" "}
                  <span className="text-white">Senifone</span>. I started in 2017 hand-coding HTML and WordPress sites,
                  moved into React, and today build full SaaS products with Next.js, Node.js and MongoDB.
                </p>
                <p>
                  Recent work includes a live-fire cybersecurity training platform, a cybersecurity tools platform and a
                  CRM dashboard — plus AI features built on the OpenAI API.
                </p>
                <p>
                  I’m known for clean, maintainable code, clear communication and reliable delivery against deadlines.
                </p>
              </Reveal>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <Reveal delay={120} className="rounded-2xl border border-line bg-panel p-6">
                  <p className="font-mono text-xs tracking-widest text-mute uppercase">Education</p>
                  <p className="mt-3 font-semibold">{education.degree}</p>
                  <p className="text-sm text-mute">{education.school}</p>
                  <p className="mt-1 font-mono text-xs text-signal/80">{education.period}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {education.courses.map((c) => (
                      <span key={c} className="rounded border border-line px-2 py-0.5 text-xs text-mute">
                        {c}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={160} className="rounded-2xl border border-line bg-panel p-6">
                  <p className="font-mono text-xs tracking-widest text-mute uppercase">Professional development</p>
                  <ul className="mt-3 space-y-2">
                    {training.map((t) => (
                      <li key={t} className="flex gap-2.5 text-sm">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT ──────────────────────────────────── */}
        <section id="contact" className="scroll-mt-20 border-t border-line py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-12 rounded-3xl border border-line bg-panel p-7 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
              <Reveal>
                <SectionLabel n="06">Contact</SectionLabel>
                <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Let’s build something great.</h2>
                <p className="mt-4 text-mute">
                  Open to full-time roles and freelance projects. I usually reply within 24 hours.
                </p>
                <div className="mt-8 space-y-3 text-sm">
                  <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/90 hover:text-signal">
                    <Icon name="mail" className="h-4 w-4 text-signal" /> {site.email}
                  </a>
                  <a href={site.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/90 hover:text-signal">
                    <Icon name="whatsapp" className="h-4 w-4 text-signal" /> WhatsApp · {site.phone}
                  </a>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/90 hover:text-signal">
                    <Icon name="phone" className="h-4 w-4 text-signal" /> Call · {site.phone}
                  </a>
                  <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/90 hover:text-signal">
                    <Icon name="github" className="h-4 w-4 text-signal" /> GitHub
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/90 hover:text-signal">
                    <Icon name="linkedin" className="h-4 w-4 text-signal" /> LinkedIn
                  </a>
                  <p className="flex items-center gap-3 text-mute">
                    <span className="h-4 w-4 text-center text-signal">◎</span> {site.location}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-mute sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p className="font-mono text-xs">Built with Next.js · Tailwind · deployed on Vercel</p>
        </div>
      </footer>
    </>
  );
}
