import Image from "next/image";
import { Placeholder, Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SheetTabs } from "@/components/SheetTabs";
import { ThemeToggle } from "@/components/ThemeToggle";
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

const btn =
  "inline-flex items-center border border-line bg-cell px-4 py-2.5 text-sm font-medium text-ink hover:border-accent";
const btnPrimary =
  "inline-flex items-center border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90";

function formatMonth(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function Home() {
  const repos = await getRepos(6);
  const { links } = profile;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <a
            href="#top"
            aria-label={`${profile.name}, back to top`}
            className="flex min-h-10 items-center gap-3 font-medium">
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center border border-accent font-display text-sm font-bold"
            >
              V
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>
          <div className="flex items-center gap-2">
            {profile.showResume && (
              <a
                href={profile.resume}
                download
                className={`${btnPrimary} min-h-10`}
              >
                Download resume
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top" className="pb-14">
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div aria-hidden="true" className="sheet-bg absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
            <div
              aria-hidden="true"
              className="fill-in mb-12 flex max-w-xl items-stretch border border-line bg-cell font-mono text-xs text-muted sm:mb-16"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <span className="border-r border-line px-3 py-2">A1</span>
              <span className="border-r border-line px-3 py-2 italic">fx</span>
              <span className="truncate px-3 py-2 text-ink">{profile.name}</span>
            </div>

            <h1 className="active-cell ml-3.5 font-display text-[clamp(2.75rem,9.5vw,7rem)] font-bold leading-[0.95] tracking-tight">
              Vishal Kumar
              <br />
              Upadhyay
            </h1>

            <p className="mt-12 font-display text-2xl font-medium sm:text-3xl">
              {profile.headline}
            </p>

            <ul className="mt-6 grid grid-cols-2 border-l border-t border-line bg-cell sm:grid-cols-3 lg:grid-cols-5">
              {profile.skillsLine.map((s, i) => (
                <li
                  key={s}
                  className="fill-in border-b border-r border-line"
                  style={{ "--i": i + 1 } as React.CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className="block border-b border-line bg-paper px-3 py-1 text-center font-mono text-[0.7rem] text-muted"
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="block px-3 py-4 font-medium">{s}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-prose text-lg text-muted">{profile.batch}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.showResume && (
                <a href={profile.resume} download className={btnPrimary}>
                  Download resume
                </a>
              )}
              <a href={links.linkedin} className={btn} rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={links.github} className={btn} rel="noopener noreferrer">
                GitHub
              </a>
              <a href={`mailto:${links.email}`} className={btn}>
                Email
              </a>
            </div>
          </div>
        </div>

        <Section id="about" title="About">
          <div className="grid gap-10 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-14">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={576}
                height={720}
                className="aspect-[4/5] w-full max-w-xs border border-line object-cover"
              />
            ) : (
              <Placeholder className="grid aspect-[4/5] w-full max-w-xs place-items-center text-center">
                <span>
                  <strong className="block text-base text-ink">Photo</strong>
                  Save an image as <code>public/photo.jpg</code>, then set{" "}
                  <code>photo</code> in <code>src/data/profile.ts</code>.
                </span>
              </Placeholder>
            )}
            {profile.about ? (
              <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
                {profile.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : (
              <Placeholder className="max-w-[62ch] self-start">
                <strong className="block text-base text-ink">About text</strong>
                A short paragraph on who Vishal is, what he is working on and
                what he wants next. Add it as <code>about</code> in{" "}
                <code>src/data/profile.ts</code>.
              </Placeholder>
            )}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="divide-y divide-line border border-line bg-cell">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.role} delay={i * 80}>
                <div className="grid gap-x-10 gap-y-3 p-5 sm:p-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_11rem]">
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {e.role}
                    </h3>
                    {e.org && <p className="mt-1 text-muted">{e.org}</p>}
                  </div>
                  <ul className="space-y-1.5 leading-relaxed">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <p className="font-mono text-sm md:text-right">
                    {e.period}
                    {e.current && (
                      <span className="mt-1 block md:ml-auto md:w-fit">
                        <span className="bg-hl px-1.5 py-0.5 text-xs font-semibold text-hl-ink">
                          Current
                        </span>
                      </span>
                    )}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="grid border-l border-t border-line md:grid-cols-2">
            {featuredProjects.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 80}
                className="border-b border-r border-line bg-cell"
              >
                <article className="flex h-full flex-col p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold leading-snug">
                    {p.href ? (
                      <a href={p.href} className="hover:text-accent">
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
                        className="border border-line bg-paper px-2.5 py-1 font-mono text-xs"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold">On GitHub</h3>
            <a
              href={links.github}
              className="text-sm text-muted underline underline-offset-4 hover:text-accent"
              rel="noopener noreferrer"
            >
              {links.githubLabel}
            </a>
          </div>
          <ul className="mt-6 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((r, i) => (
              <Reveal
                as="li"
                key={r.name}
                delay={(i % 3) * 70}
                className="border-b border-r border-line bg-cell"
              >
                <a
                  href={r.url}
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col p-6 hover:bg-paper"
                >
                  <h4 className="break-words font-mono text-base font-semibold group-hover:text-accent">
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
                          className="size-2 bg-accent"
                        />
                        {r.language}
                      </span>
                    )}
                    {r.stars > 0 && <span>{r.stars} stars</span>}
                    {r.forks > 0 && <span>{r.forks} forks</span>}
                    <span>Updated {formatMonth(r.pushedAt)}</span>
                  </p>
                </a>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <ul className="grid grid-cols-2 border-l border-t border-line bg-cell sm:grid-cols-3 lg:grid-cols-4">
            {skills.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                delay={(i % 4) * 60}
                className="border-b border-r border-line p-5"
              >
                <span className="block font-display text-lg font-semibold">
                  {s.name}
                </span>
                {s.note && (
                  <span
                    className={`mt-1.5 inline-block text-sm ${
                      s.note === "Learning"
                        ? "bg-hl px-1.5 py-0.5 text-xs font-semibold text-hl-ink"
                        : "text-muted"
                    }`}
                  >
                    {s.note}
                  </span>
                )}
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="achievements" title="Achievements">
          <ul className="divide-y divide-line border border-line bg-cell">
            {achievements.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 80}>
                <div className="grid gap-x-10 gap-y-1 p-5 sm:p-7 md:grid-cols-[6rem_1fr]">
                  <p className="font-mono text-sm text-muted">{a.year}</p>
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {a.title}
                    </h3>
                    {a.detail && <p className="mt-1 text-muted">{a.detail}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education">
          <ul className="divide-y divide-line border border-line bg-cell">
            {education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 80}>
                <div className="grid gap-x-10 gap-y-1 p-5 sm:p-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_11rem]">
                  <h3 className="font-display text-xl font-semibold leading-snug">
                    {e.degree}
                  </h3>
                  <p className="text-muted">{e.school}</p>
                  <p className="font-mono text-sm md:text-right">{e.period}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="writing" title="Writing samples">
          {profile.writingSamples.length ? (
            <ul className="divide-y divide-line border border-line bg-cell">
              {profile.writingSamples.map((w) => (
                <li key={w.title} className="p-5 sm:p-7">
                  <h3 className="font-display text-xl font-semibold">
                    {w.href ? (
                      <a href={w.href} className="hover:text-accent">
                        {w.title}
                      </a>
                    ) : (
                      w.title
                    )}
                  </h3>
                  {w.outlet && <p className="mt-1 text-muted">{w.outlet}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <Placeholder className="max-w-[62ch]">
              <strong className="block text-base text-ink">Writing samples</strong>
              Links to published or client-approved pieces from his freelance
              content writing. Add them as <code>writingSamples</code> in{" "}
              <code>src/data/profile.ts</code>.
            </Placeholder>
          )}
        </Section>

        <Section id="contact" title="Contact">
          <Reveal>
            <a
              href={`mailto:${links.email}`}
              className="break-all font-display text-2xl font-semibold underline decoration-accent decoration-2 underline-offset-8 hover:text-accent sm:text-4xl"
            >
              {links.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-3">
              <li>
                <a href={links.linkedin} className={btn} rel="noopener noreferrer">
                  {links.linkedinLabel}
                </a>
              </li>
              <li>
                <a href={links.github} className={btn} rel="noopener noreferrer">
                  {links.githubLabel}
                </a>
              </li>
              {profile.showResume && (
                <li>
                  <a href={profile.resume} download className={btnPrimary}>
                    Download resume
                  </a>
                </li>
              )}
            </ul>
          </Reveal>
        </Section>

        <footer className="border-t border-line py-8 text-center text-sm text-muted">
          {profile.name}
        </footer>
      </main>

      <SheetTabs tabs={tabs} />
    </>
  );
}
