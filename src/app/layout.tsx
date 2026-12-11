import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

const role = profile.roles.join(" and ");
const description = `${profile.headline}. ${profile.hook} ${profile.batch}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${role}`,
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} | ${role}`,
    description,
    firstName: "Vishal Kumar",
    lastName: "Upadhyay",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${role}`,
    description,
  },
};

export const viewport: Viewport = { themeColor: "#0c0d11", viewportFit: "cover" };

// Dark is the default; only a saved "light" choice changes it, before first paint.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(_){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
