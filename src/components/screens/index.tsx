import type { ReactNode } from "react";
import { BemScreen } from "./bem";
import { PerantaraScreen } from "./perantara";
import { LspScreen } from "./lsp";
import { MotionItScreen } from "./motion-it";
import { PhishingScreen } from "./phishing";
import { DigitScreen } from "./digit";
import { SuitmediaScreen } from "./suitmedia";
import { ChiffonScreen, IdmcScreen, LibraryScreen, SatuSehatScreen, SilaboeScreen, YayasanScreen } from "./more";

/** The cover screen of each project, with the address its browser frame shows. */
export const SCREENS: Record<string, { url: string; render: () => ReactNode }> = {
  "suitmedia-ideas": { url: "localhost:3000/ideas", render: () => <SuitmediaScreen /> },
  "motion-it": { url: "localhost:5173/editor", render: () => <MotionItScreen /> },
  "phishing-detector": { url: "phising-detector-ugm.vercel.app", render: () => <PhishingScreen /> },
  "digit-recognizer": { url: "flask-digit-recognizer-v2.vercel.app", render: () => <DigitScreen /> },
  "bem-km-sv-ugm": { url: "bemkmsvugm.com", render: () => <BemScreen /> },
  "perantara-fest": { url: "perantarafest.com", render: () => <PerantaraScreen /> },
  "library-platform": { url: "grafana.local/d/library", render: () => <LibraryScreen /> },
  "chiffon-wonosari": { url: "tokoroti/branch", render: () => <ChiffonScreen /> },
  "silaboe-ugm": { url: "silaboe.dtedi.sv.ugm.ac.id", render: () => <SilaboeScreen /> },
  "satu-sehat": { url: "localhost:5000/apidocs", render: () => <SatuSehatScreen /> },
  "yayasan-matholiul-huda": { url: "matholiulhuda.sch.id", render: () => <YayasanScreen /> },
  "idmc-chatbot": { url: "ai-idmc.datains.id/chat", render: () => <IdmcScreen /> },
  "lsp-ugm": { url: "lsp.ugm.ac.id", render: () => <LspScreen /> },
};
