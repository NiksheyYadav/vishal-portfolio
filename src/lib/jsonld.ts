import { achievements, education, profile, skills } from "@/data/profile";
import { siteUrl } from "./site";

/** schema.org ProfilePage + Person, built only from the facts in profile.ts. */
export function buildJsonLd() {
  const personId = `${siteUrl}/#person`;
  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.roles.join("; "),
    description: `${profile.hook} ${profile.batch}.`,
    image: profile.photo ? `${siteUrl}${profile.photo}` : undefined,
    email: `mailto:${profile.links.email}`,
    sameAs: [profile.links.linkedin, profile.links.github],
    alumniOf: education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.school,
    })),
    knowsAbout: [
      ...new Set([...profile.skillsLine, ...skills.map((s) => s.name)]),
    ],
    award: achievements.map((a) => `${a.title} (${a.year})`),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${profile.name} | ${profile.roles[0]}`,
        inLanguage: "en",
        mainEntity: { "@id": personId },
      },
      person,
    ],
  };
}
