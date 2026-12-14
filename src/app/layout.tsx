import { Suspense } from "react";
import { IntroGate } from "@/components/site/intro-gate";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Dock } from "@/components/site/dock";
import { Toaster } from "@/components/site/toaster";
import { profile } from "@/lib/content/profile";
import { projects, TRACK_LABEL } from "@/lib/content/projects";
import { PaletteTrigger } from "@/components/site/palette-trigger";

export const metadata: Metadata = {
  title: {
    default: `${profile.short} · Software engineer, ML and motion`,
    template: `%s · ${profile.short}`,
  },
  description:
    "Rizwan Hamka builds web platforms, trains models that ship and animates the parts in between. Software Engineering at Universitas Gadjah Mada, open to an internship from January 2027.",
  metadataBase: new URL("https://rizwanhamka.dev"), // TODO(real): your domain
  openGraph: { type: "website", siteName: profile.short },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: an inline script on the home page sets data-entered on <html>
    // before React hydrates, so the opening never flashes on a link to a section (/#work). Only this element's
    // own attributes are exempt; everything inside is still checked.
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        {/* A link to a home section (/#work) skips the opening; this hides it before paint. Lives here, not in the page, because React will not run a script rendered on the client. */}
        <script dangerouslySetInnerHTML={{ __html: `if(location.pathname==="/"&&location.hash.length>1)document.documentElement.setAttribute("data-entered","")` }} />
      </head>
      <body className="flex min-h-full flex-col bg-page text-ink">
        <a
          href="#main"
          className="sr-only z-[60] rounded-sm bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {/* The opening is in the first HTML, so a fresh load of "/" shows it at once and it doubles as the loading screen */}
        <Suspense fallback={null}>
          <IntroGate />
        </Suspense>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <div aria-hidden className="edge-blur" />
        <Dock />
        <Toaster />
        <PaletteTrigger
          projects={projects.map((p) => ({ slug: p.slug, title: p.title, kind: p.kind, tracks: p.tracks.map((t) => TRACK_LABEL[t]).join(" "), stack: p.stack.join(" ") }))}
        />
      </body>
    </html>
  );
}
