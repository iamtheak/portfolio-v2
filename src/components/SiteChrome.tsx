"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { PROJECT_TV_MODEL } from "../lib/project-tv";
import { BootIntro } from "./BootIntro";
import { Guide, Header } from "./Chrome";
import { MusicProvider } from "./Music";
import { PageTransitionProvider } from "./PageTransition";

/* Persistent shell: intro plays once per session, chrome survives page wipes */
export function SiteChrome({ children }: { children: ReactNode }) {
  const [started, setStarted] = useState(false);
  const pathname = usePathname();
  const modelRequested = useRef(false);

  useEffect(() => {
    if (!started || pathname === "/projects" || modelRequested.current) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || connection?.effectiveType?.endsWith("2g")) return;

    const warmModel = () => {
      modelRequested.current = true;
      // Warm the HTTP cache without loading Three.js on this route.
      void fetch(PROJECT_TV_MODEL, { priority: "low" })
        .then(async (response) => {
          if (!response.ok) throw new Error("TV model download failed");
          await response.blob();
        })
        .catch(() => { modelRequested.current = false; });
    };

    if (typeof window.requestIdleCallback === "function") {
      const idle = window.requestIdleCallback(warmModel, { timeout: 2000 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = window.setTimeout(warmModel, 1000);
    return () => window.clearTimeout(timer);
  }, [pathname, started]);

  return (
    <PageTransitionProvider>
      <MusicProvider>
        <BootIntro onDone={() => setStarted(true)} />
        {pathname !== "/projects" && (
          <div className="scanlines pointer-events-none fixed inset-0 z-30" aria-hidden="true" />
        )}
        <Header />
        <main id="main" className="pb-40">
          {children}
        </main>
        <Guide started={started} />
      </MusicProvider>
    </PageTransitionProvider>
  );
}
