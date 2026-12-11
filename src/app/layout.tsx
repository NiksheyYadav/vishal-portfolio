import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/profile";

const role = profile.roles.join(" and ");
const description = `${profile.headline}. ${profile.hook} ${profile.batch}.`;

export const metadata: Metadata = {
  title: `${profile.name} | ${role}`,
  description,
  openGraph: {
    title: `${profile.name} | ${role}`,
    description,
    type: "website",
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
