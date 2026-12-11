import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/profile";
import { MotionProvider } from "@/components/MotionProvider";

const role = profile.headline.split(" | ")[0];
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

export const viewport: Viewport = {
  themeColor: "#070912",
};

// Runs before first paint: dark by default, saved choice wins.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":true;document.documentElement.classList.toggle("dark",d)}catch(_){document.documentElement.classList.add("dark")}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
