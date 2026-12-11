import Image from "next/image";
import { Choreo } from "@/components/Choreo";
import { CommandHost } from "@/components/CommandHost";
import { CountUp } from "@/components/CountUp";
import { GlassFx } from "@/components/GlassFx";
import { Cursor } from "@/components/Cursor";
import { ProjectArt } from "@/components/ProjectArt";
import { Scene } from "@/components/Scene";
import { ResumeHost } from "@/components/ResumeHost";
import { ResumeLink } from "@/components/ResumeLink";
import { Scr } from "@/components/Scr";
import {
  achievements,
  education,
  experience,
  featuredProjects,
  profile,
  skills,
} from "@/data/profile";
import { getRepos } from "@/lib/github";
import { buildJsonLd } from "@/lib/jsonld";

const wrap = "stage-in mx-auto max-w-[88rem] px-5 sm:px-8 lg:pl-48";
const h2 = "font-display text-[clamp(2rem,5.4vw,4.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em]";

function formatMonth(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Counters inside a sentence: any digits animate up when seen. */
function withCounters(text: string) {
  return text
    .split(/(\d+)/)
    .map((part, i) => (/^\d+$/.test(part) ? <CountUp key={i} value={Number(part)} /> : part));
}

function StageIntro({
  n,
  name,
  code,
  line,
}: {
  n: string;
  name: string;
  code: string;
  line: string;
}) {
  return (
    <div className="relative flex items-end justify-between gap-6 border-b border-ln pb-8 pt-40">
      <div>
        <p className="label flex flex-wrap gap-x-4">
          <span>stage {n} of 04</span>
          <span className="text-fg">{name}</span>
        </p>
        <p className="mono mt-2 text-sm">{code}</p>
        <p className="mt-6 max-w-[22ch] font-display text-[clamp(1.6rem,4.2vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
          <Scr>{line}</Scr>
        </p>
      </div>
      <span aria-hidden="true" data-drift className="numeral text-[clamp(6rem,19vw,16rem)]">
        {n}
      </span>
    </div>
  );
}

export default async function Home() {
  const repos = await getRepos(6);
  const { links } = profile;
  const nameWords = profile.name.split(" ");
  const resume = profile.showResume ? profile.resume : null;
  const preview = profile.resumePreview;

  const jump = [
    { label: "Home", id: "top", hint: "01 raw" },
    { label: "About", id: "about", hint: "01 raw" },
    { label: "Skills", id: "skills", hint: "02 clean" },
    { label: "Education", id: "education", hint: "02 clean" },
    { label: "Experience", id: "experience", hint: "03 model" },
    { label: "Projects", id: "projects", hint: "03 model" },
    { label: "Achievements", id: "achievements", hint: "04 insight" },
    { label: "Contact", id: "contact", hint: "04 insight" },
  ];
  const actions = [
    { label: "Send an email", href: `mailto:${links.email}`, hint: links.email },
    { label: "Open LinkedIn", href: links.linkedin },
    { label: "Open GitHub", href: links.github },
    ...(resume ? [{ label: "View resume", resume: true }] : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Scene />
      <Cursor />
      <CommandHost
        name={profile.name}
        resume={resume}
        resumePreview={preview}
        jump={jump}
        links={actions}
        repos={repos.map((r) => ({ name: r.name, url: r.url }))}
      />
      <Choreo />
      <GlassFx />
      {resume && <ResumeHost pdf={resume} preview={preview} name={profile.name} />}

      <main id="main" className="relative overflow-x-clip">
        {/* ============ Stage 1: raw data ============ */}
        <section id="top" data-stage="raw" className="stage" aria-label="Introduction">
          <div aria-hidden="true" className="dot-fallback absolute inset-0 z-0" />
          <div className={`${wrap} flex min-h-[100svh] flex-col justify-center pb-14 pt-24`}>
            <p
              className="fade-up label flex flex-wrap gap-x-4"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <span>stage 01 of 04</span>
              <span className="text-fg">raw data</span>
            </p>
            <p
              className="fade-up mono mt-1 text-sm text-mut"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              {'df = load("vishal-kumar-upadhyay")'}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,6.6vw,5.8rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              {nameWords.map((w, i) => (
                <span key={w} className="mask-line">
                  <span style={{ "--i": i } as React.CSSProperties}>{w}</span>
                </span>
              ))}
            </h1>

            <p
              className="fade-up mt-6 font-display text-[clamp(1.1rem,2.3vw,1.8rem)] font-semibold tracking-tight"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              {profile.roles[0]}
              <span className="mt-1 block text-ac">{profile.roles[1]}</span>
            </p>
            <p
              className="fade-up mt-3 max-w-[44ch] text-lg leading-relaxed text-mut sm:text-xl"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              {profile.hook}
            </p>

            <ul
              aria-label="Core skills"
              className="fade-up mt-6 flex flex-wrap gap-2"
              style={{ "--i": 5 } as React.CSSProperties}
            >
              {profile.skillsLine.map((s) => (
                <li
                  key={s}
                  className="mono panel rounded-full px-3.5 py-1.5 text-sm"
                >
                  {s}
                </li>
              ))}
            </ul>

            <ul
              className="fade-up panel mt-7 grid max-w-3xl sm:grid-cols-3"
              style={{ "--i": 6 } as React.CSSProperties}
            >
              {profile.proof.map((p) => (
                <li
                  key={p.label}
                  className="border-t border-ln p-4 first:border-t-0 sm:border-l sm:border-t-0 sm:first:border-l-0"
                >
                  <span className="block font-display text-3xl font-extrabold text-ac">{p.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-mut">{p.label}</span>
                </li>
              ))}
            </ul>

            <div
              className="fade-up mt-7 flex flex-wrap gap-3"
              style={{ "--i": 7 } as React.CSSProperties}
            >
              <a href={`mailto:${links.email}`} className="btn btn-solid">
                Get in touch
              </a>
              {resume && (
                <ResumeLink href={resume} preview={preview} className="btn">
                  Resume
                </ResumeLink>
              )}
              <a href={links.linkedin} className="btn" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={links.github} className="btn" rel="noopener noreferrer">
                GitHub
              </a>
            </div>

            <p
              className="fade-up label mt-6 hidden sm:block"
              style={{ "--i": 8 } as React.CSSProperties}
            >
              Press <span className="kbd">Ctrl K</span> for the command menu, or{" "}
              <span className="kbd">`</span> for a terminal.
            </p>
          </div>

          <div id="about" className={`${wrap} scroll-mt-4 py-24`}>
            <Scr as="h2" className={h2}>
              About
            </Scr>
            <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16">
              <figure data-reveal>
                {profile.photo ? (
                  <div className="frame">
                    <div className="photo-shape relative aspect-[4/5] bg-black/20">
                      <Image
                        data-parallax
                        src={profile.photo}
                        alt={`Portrait of ${profile.name}`}
                        fill
                        sizes="(min-width: 768px) 20rem, 90vw"
                        className="object-cover object-[50%_15%]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="frame photo-shape grid aspect-[4/5] place-items-center border border-dashed border-ln p-6 text-center text-sm text-mut">
                    Add a photo at public/photo.jpg
                  </div>
                )}
                <figcaption className="label mt-5">subject: vishal-kumar-upadhyay</figcaption>
              </figure>
              <div data-reveal className="panel self-start p-6 sm:p-9">
                {profile.about ? (
                  <div className="max-w-[58ch] space-y-5 text-lg leading-relaxed sm:text-xl">
                    {profile.about.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-mut">Add an about text in src/data/profile.ts.</p>
                )}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="stage-in overflow-hidden border-y border-ln py-5 text-fg"
          >
            <div className="marquee">
              <div
                data-marquee
                className="marquee-track font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold tracking-[-0.03em]"
              >
                {[0, 1].map((k) => (
                  <span key={k} className="flex shrink-0 items-center gap-8 pr-8">
                    {profile.skillsLine.map((s) => (
                      <span key={s} className="flex items-center gap-8">
                        <span className="outline-text">{s}</span>
                        <span className="text-ac">/</span>
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ Stage 2: clean ============ */}
        <div id="stage-clean" data-stage="clean" className="stage">
          <div className={`${wrap} pb-28`}>
            <StageIntro
              n="02"
              name="clean"
              code="df = df.dropna().normalize()"
              line="The toolkit, structured."
            />

            <section id="skills" className="scroll-mt-4 pt-24" aria-labelledby="skills-t">
              <Scr as="h2" className={h2}>
                Skills
              </Scr>
              <span id="skills-t" className="sr-only">
                Skills
              </span>
              <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {skills.map((s) => (
                  <li
                    key={s.name}
                    data-reveal
                    className="tile flex min-h-[9.5rem] flex-col justify-between p-5"
                  >
                    <span className="font-display text-xl font-bold leading-tight tracking-tight">
                      {s.name}
                    </span>
                    {s.note ? (
                      <span
                        className={`mono mut w-fit text-sm ${
                          s.note === "Learning" ? "rounded-full bg-ac px-2.5 py-0.5 font-bold text-stage" : "text-mut"
                        }`}
                      >
                        {s.note}
                      </span>
                    ) : (
                      <span aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section id="education" className="scroll-mt-4 pt-28">
              <Scr as="h2" className={h2}>
                Education
              </Scr>
              <ul className="mt-12">
                {education.map((e) => (
                  <li
                    key={e.degree}
                    data-reveal
                    className="row hover grid gap-2 px-2 py-7 md:grid-cols-[11rem_1fr_1fr] md:items-baseline md:gap-8 md:px-5"
                  >
                    <span className="mono mut text-sm text-mut">{e.period}</span>
                    <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {e.degree}
                    </span>
                    <span className="mut text-mut">{e.school}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* ============ Stage 3: model ============ */}
        <div id="stage-model" data-stage="model" className="stage">
          <div className={`${wrap} pb-28`}>
            <StageIntro
              n="03"
              name="model"
              code="model.fit(experience, projects)"
              line="Where the toolkit gets used."
            />

            <section id="experience" className="scroll-mt-4 pt-24">
              <Scr as="h2" className={h2}>
                Experience
              </Scr>
              <ul className="mt-12">
                {experience.map((e) => (
                  <li
                    key={e.role}
                    data-reveal
                    className="row hover grid gap-4 px-2 py-8 md:grid-cols-[12rem_1fr_1.1fr] md:gap-8 md:px-5"
                  >
                    <div>
                      <p className="mono mut text-sm text-mut">{e.period}</p>
                      {e.current && (
                        <p className="mono mt-2 inline-block rounded-full bg-ac px-2.5 py-0.5 text-xs font-bold text-stage">
                          current
                        </p>
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                        {e.role}
                      </h3>
                      {e.org && <p className="mut mt-1 text-mut">{e.org}</p>}
                    </div>
                    <ul className="space-y-2 leading-relaxed">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-ac" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            <section id="projects" className="scroll-mt-4 pt-28">
              <Scr as="h2" className={h2}>
                Projects
              </Scr>
              <ul className="mt-12 grid gap-4 md:grid-cols-2">
                {featuredProjects.map((p, i) => (
                  <li key={p.title} data-reveal className="panel flex flex-col p-6 sm:p-8">
                    <ProjectArt kind={i === 0 ? "bars" : "scan"} />
                    <h3 className="mt-8 font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                      {p.href ? (
                        <a href={p.href} className="ulink">
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </h3>
                    {p.description && <p className="mut mt-3 max-w-[58ch] text-mut">{p.description}</p>}
                    <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                      {p.stack.map((s) => (
                        <li key={s} className="mono rounded-full border border-ln px-3 py-1 text-xs">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <div className="mt-20 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-extrabold tracking-tight">On GitHub</h3>
                <a href={links.github} rel="noopener noreferrer" className="ulink mono text-sm">
                  {links.githubLabel}
                </a>
              </div>
              <ul className="mt-6">
                {repos.map((r) => (
                  <li key={r.name} data-reveal>
                    <a
                      href={r.url}
                      rel="noopener noreferrer"
                      className="row grid gap-2 px-2 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_11rem] md:items-baseline md:gap-8 md:px-5"
                    >
                      <span className="mono break-words font-bold">{r.name}</span>
                      <span className="mut text-sm leading-relaxed text-mut">{r.description}</span>
                      <span className="mono mut flex flex-wrap gap-x-4 text-xs text-mut md:justify-end">
                        {r.language && <span>{r.language}</span>}
                        {r.stars > 0 && <span>{r.stars} stars</span>}
                        <span>{formatMonth(r.pushedAt)}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* ============ Stage 4: insight ============ */}
        <div id="stage-insight" data-stage="insight" className="stage">
          <div className={`${wrap} pb-32`}>
            <StageIntro
              n="04"
              name="insight"
              code="df.insight()"
              line="What came out of it."
            />

            <section id="achievements" className="scroll-mt-4 pt-24">
              <Scr as="h2" className={h2}>
                Achievements
              </Scr>
              <ul className="mt-12">
                {achievements.map((a) => (
                  <li
                    key={a.title}
                    data-reveal
                    className="row hover grid gap-3 px-2 py-8 md:grid-cols-[8rem_1fr] md:gap-8 md:px-5"
                  >
                    <span className="mono mut text-sm text-mut">{a.year}</span>
                    <div>
                      <h3 className="font-display text-[clamp(1.4rem,3.6vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
                        {a.title}
                      </h3>
                      {a.detail && (
                        <p className="mut mt-3 text-lg text-mut">{withCounters(a.detail)}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section id="contact" className="scroll-mt-4 pt-32">
              <Scr as="h2" className={h2}>
                Contact
              </Scr>
              <p className="mt-10">
                <a
                  href={`mailto:${links.email}`}
                  className="ulink break-all font-display text-[clamp(1.3rem,4.9vw,4.2rem)] font-extrabold leading-tight tracking-[-0.03em]"
                >
                  <Scr>{links.email}</Scr>
                </a>
              </p>
              <ul className="mt-10 flex flex-wrap gap-3">
                <li>
                  <a href={`mailto:${links.email}`} className="btn btn-solid">
                    Send an email
                  </a>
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
                {resume && (
                  <li>
                    <ResumeLink href={resume} preview={preview} className="btn">
                      View resume
                    </ResumeLink>
                  </li>
                )}
              </ul>
              <p className="mono mt-20 text-sm">
                {profile.name}. Press <span className="kbd">`</span> to open the terminal.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
