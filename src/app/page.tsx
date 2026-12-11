import Image from "next/image";
import { CountUp } from "@/components/CountUp";
import { FloatingNav } from "@/components/FloatingNav";
import { Magnetic } from "@/components/Magnetic";
import { ParticleField } from "@/components/ParticleField";
import { ProjectArt } from "@/components/ProjectArt";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Placeholder, Section } from "@/components/Section";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Timeline } from "@/components/Timeline";
import { TiltCard } from "@/components/TiltCard";
import {
  achievements,
  education,
  experience,
  featuredProjects,
  profile,
  skills,
  tabs,
} from "@/data/profile";
import { getRepos } from "@/lib/github";

const dotColors = ["bg-cyan", "bg-violet", "bg-pink", "bg-amber"];

function formatMonth(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Wraps any digits in a string with an animated counter. */
function withCounters(text: string) {
  return text.split(/(\d+)/).map((part, i) =>
    /^\d+$/.test(part) ? <CountUp key={i} value={Number(part)} /> : part,
  );
}

export default async function Home() {
  const repos = await getRepos(6);
  const { links } = profile;
  const [role, skillsText] = profile.headline.split(" | ");
  const nameWords = profile.name.split(" ");

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-30 border-b border-line bg-paper/70">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <a
            href="#top"
            className="group flex min-h-11 items-center gap-3 font-medium"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#6d3df0] to-[#c026d3] font-display text-sm font-bold text-white transition-transform group-hover:rotate-6 group-hover:scale-110"
            >
              VK
            </span>
            <span className="sr-only sm:not-sr-only">{profile.name}</span>
          </a>
          <div className="flex items-center gap-2">
            {profile.showResume && (
              <a href={profile.resume} download className="btn btn-primary">
                Download resume
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top" className="overflow-x-clip pb-28">
        {/* Hero */}
        <div className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="aurora">
            <i
              style={
                { "--c": "var(--a1)", "--t": "26s", top: "-25%", left: "-15%" } as React.CSSProperties
              }
            />
            <i
              style={
                { "--c": "var(--a2)", "--t": "30s", top: "5%", right: "-25%" } as React.CSSProperties
              }
            />
            <i
              style={
                { "--c": "var(--a3)", "--t": "34s", bottom: "-35%", left: "20%" } as React.CSSProperties
              }
            />
          </div>
          <ParticleField />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper"
          />

          <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-10 sm:px-8 sm:py-14">
            <p
              className="fade-up inline-flex w-fit items-center gap-2 rounded-full border border-line bg-cell px-4 py-1.5 text-sm"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <span className="pulse-dot size-2 rounded-full bg-cyan" />
              {profile.batch}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.75rem,8.2vw,6.25rem)] font-bold leading-[0.95] tracking-tight">
              {nameWords.map((w, i) => (
                <span key={w}>
                  <span
                    className="word"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span
                      className={
                        i === nameWords.length - 1 ? "grad-text" : ""
                      }
                    >
                      {w}
                    </span>
                  </span>{" "}
                </span>
              ))}
            </h1>

            <p
              className="fade-up mt-5 font-display text-2xl font-medium sm:text-4xl"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              {role}
            </p>
            <p
              className="fade-up mt-3 max-w-[48ch] text-lg leading-relaxed text-muted sm:text-xl"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              {profile.hook}
            </p>

            <ul
              aria-label="Core skills"
              className="mt-6 flex flex-wrap gap-2.5"
              title={skillsText}
            >
              {profile.skillsLine.map((s, i) => (
                <li
                  key={s}
                  className="fade-up"
                  style={{ "--i": 5 + i } as React.CSSProperties}
                >
                  <span
                    className="chip-float flex items-center gap-2 rounded-full border border-line bg-cell px-4 py-2 text-sm font-medium"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${dotColors[i % dotColors.length]}`}
                    />
                    {s}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {profile.proof.map((p, i) => (
                <li
                  key={p.label}
                  className="fade-up"
                  style={{ "--i": 10 + i } as React.CSSProperties}
                >
                  <div className="h-full rounded-2xl border border-line bg-cell p-4 transition-transform hover:-translate-y-1">
                    <p className="grad-text font-display text-3xl font-bold">
                      {p.value}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-muted">
                      {p.label}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div
              className="fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ "--i": 14 } as React.CSSProperties}
            >
              <Magnetic>
                <a href={`mailto:${links.email}`} className="btn btn-primary">
                  Get in touch <Arrow />
                </a>
              </Magnetic>
              {profile.showResume && (
                <a href={profile.resume} download className="btn">
                  Download resume
                </a>
              )}
              <a href={links.linkedin} className="btn" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={links.github} className="btn" rel="noopener noreferrer">
                GitHub
              </a>
            </div>

            <div
              aria-hidden="true"
              className="scroll-cue mx-auto mt-10 hidden h-10 w-6 rounded-full border border-line pt-1 lg:block"
            />
          </div>
        </div>

        <Section id="about" title="About">
          <div className="grid gap-10 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-14">
            <Reveal>
              <div className="ring-spin max-w-xs">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    width={576}
                    height={720}
                    className="relative aspect-[4/5] w-full rounded-[1.65rem] object-cover object-[50%_15%]"
                  />
                ) : (
                  <div className="relative grid aspect-[4/5] w-full place-items-center rounded-[1.65rem] bg-paper p-6 text-center text-sm leading-relaxed text-muted">
                    <span>
                      <strong className="block text-base text-ink">Photo</strong>
                      Save an image as <code>public/photo.jpg</code>, then set{" "}
                      <code>photo</code> in <code>src/data/profile.ts</code>.
                    </span>
                  </div>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              {profile.about ? (
                <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
                  {profile.about.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              ) : (
                <Placeholder className="max-w-[62ch]">
                  <strong className="block text-base text-ink">About text</strong>
                  A short paragraph on who Vishal is, what he is working on and
                  what he wants next. Add it as <code>about</code> in{" "}
                  <code>src/data/profile.ts</code>.
                </Placeholder>
              )}
            </Reveal>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <Timeline items={experience} />
        </Section>

        <Section id="projects" title="Projects">
          <ul className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <article className="flex h-full flex-col p-6 sm:p-8">
                    <ProjectArt kind={i === 0 ? "bars" : "scan"} />
                    <h3 className="mt-6 font-display text-2xl font-semibold leading-snug">
                      {p.href ? (
                        <a href={p.href} className="hover:text-cyan">
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </h3>
                    {p.description && (
                      <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">
                        {p.description}
                      </p>
                    )}
                    <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-line px-3 py-1 font-mono text-xs"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl font-semibold">On GitHub</h3>
            <a
              href={links.github}
              className="ulink rounded text-sm text-muted hover:text-white"
              rel="noopener noreferrer"
            >
              {links.githubLabel}
            </a>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((r, i) => (
              <Reveal as="li" key={r.name} delay={(i % 3) * 0.08}>
                <TiltCard className="h-full" max={9}>
                  <a
                    href={r.url}
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col p-6"
                  >
                    <h4 className="break-words font-mono text-base font-semibold transition-colors group-hover:text-cyan">
                      {r.name}
                    </h4>
                    {r.description && (
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {r.description}
                      </p>
                    )}
                    <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 font-mono text-xs text-muted">
                      {r.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full bg-violet"
                          />
                          {r.language}
                        </span>
                      )}
                      {r.stars > 0 && <span>{r.stars} stars</span>}
                      {r.forks > 0 && <span>{r.forks} forks</span>}
                      <span>Updated {formatMonth(r.pushedAt)}</span>
                    </p>
                  </a>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <StaggerGroup className="flex flex-wrap gap-3 sm:gap-4">
            {skills.map((s, i) => (
              <StaggerItem key={s.name}>
                <div className="group flex items-center gap-3 rounded-2xl border border-line bg-cell px-5 py-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet hover:shadow-xl hover:shadow-violet/25">
                  <span
                    aria-hidden="true"
                    className={`size-3 rounded-full transition-transform duration-300 group-hover:scale-150 ${dotColors[i % dotColors.length]}`}
                  />
                  <span>
                    <span className="block font-display text-lg font-semibold">
                      {s.name}
                    </span>
                    {s.note && (
                      <span
                        className={`text-sm ${
                          s.note === "Learning"
                            ? "inline-flex items-center gap-1.5 text-amber"
                            : "text-muted"
                        }`}
                      >
                        {s.note === "Learning" && (
                          <span className="pulse-dot size-1.5 rounded-full bg-amber" />
                        )}
                        {s.note}
                      </span>
                    )}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Section>

        <Section id="achievements" title="Achievements">
          <ul className="grid gap-5 md:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col p-6 sm:p-7">
                    <p className="grad-text w-fit font-display text-5xl font-bold">
                      {a.year}
                    </p>
                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug">
                      {a.title}
                    </h3>
                    {a.detail && (
                      <p className="mt-2 text-muted">{withCounters(a.detail)}</p>
                    )}
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education">
          <ul className="grid gap-5 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <div className="p-6 sm:p-7">
                    <p className="font-mono text-sm text-muted">{e.period}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">
                      {e.degree}
                    </h3>
                    <p className="mt-1 text-muted">{e.school}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="writing" title="Writing samples">
          {profile.writingSamples.length ? (
            <ul className="grid gap-5 md:grid-cols-2">
              {profile.writingSamples.map((w) => (
                <Reveal as="li" key={w.title}>
                  <TiltCard className="h-full">
                    <div className="p-6">
                      <h3 className="font-display text-xl font-semibold">
                        {w.href ? (
                          <a href={w.href} className="hover:text-cyan">
                            {w.title}
                          </a>
                        ) : (
                          w.title
                        )}
                      </h3>
                      {w.outlet && <p className="mt-1 text-muted">{w.outlet}</p>}
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal>
              <Placeholder className="max-w-[62ch]">
                <strong className="block text-base text-ink">
                  Writing samples
                </strong>
                Links to published or client-approved pieces from his freelance
                content writing. Add them as <code>writingSamples</code> in{" "}
                <code>src/data/profile.ts</code>.
              </Placeholder>
            </Reveal>
          )}
        </Section>

        <Section id="contact" title="Contact">
          <Reveal>
            <a
              href={`mailto:${links.email}`}
              className="ulink break-all font-display text-2xl font-semibold sm:text-5xl"
            >
              {links.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-3">
              <li>
                <Magnetic>
                  <a href={`mailto:${links.email}`} className="btn btn-primary">
                    Send an email <Arrow />
                  </a>
                </Magnetic>
              </li>
              <li>
                <a href={links.linkedin} className="btn" rel="noopener noreferrer">
                  {links.linkedinLabel}
                </a>
              </li>
              <li>
                <a href={links.github} className="btn" rel="noopener noreferrer">
                  {links.githubLabel}
                </a>
              </li>
              {profile.showResume && (
                <li>
                  <a href={profile.resume} download className="btn">
                    Download resume
                  </a>
                </li>
              )}
            </ul>
          </Reveal>
        </Section>

        <footer className="py-10 text-center text-sm text-muted">
          {profile.name}
        </footer>
      </main>

      <FloatingNav tabs={tabs} />
    </>
  );
}
