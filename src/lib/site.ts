/** Canonical origin. Vercel provides the production domain at build time; set NEXT_PUBLIC_SITE_URL to override. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");
