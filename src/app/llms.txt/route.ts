import {
  achievements,
  education,
  experience,
  featuredProjects,
  profile,
  skills,
} from "@/data/profile";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-language summary for AI assistants (llms.txt convention), generated from the same data as the page. */
export function GET() {
  const l = profile.links;
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.roles.join(" and ")}. ${profile.hook} ${profile.batch}.`,
    "",
    "## About",
    ...(profile.about ?? []).map((p) => `- ${p}`),
    "",
    "## Experience",
    ...experience.map(
      (e) =>
        `- ${e.role}${e.org ? `, ${e.org}` : ""} (${e.period}): ${e.points.join("; ")}`,
    ),
    "",
    "## Projects",
    ...featuredProjects.map((p) => `- ${p.title} (${p.stack.join(", ")})`),
    `- More on GitHub: ${l.github}`,
    "",
    "## Skills",
    ...skills.map((s) => `- ${s.name}${s.note ? ` (${s.note})` : ""}`),
    "",
    "## Achievements",
    ...achievements.map(
      (a) => `- ${a.title}, ${a.year}${a.detail ? `: ${a.detail}` : ""}`,
    ),
    "",
    "## Education",
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.period})`),
    "",
    "## Links",
    `- Portfolio: ${siteUrl}`,
    `- LinkedIn: ${l.linkedin}`,
    `- GitHub: ${l.github}`,
    `- Email: ${l.email}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
