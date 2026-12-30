"use client";

import dynamic from "next/dynamic";
import type { ModuleKey, Shot } from "@/lib/content/projects";
import { SCHEMAS } from "@/lib/content/schemas";
import { CHIFFON_API, PREDICT_API, SATUSEHAT_API, YAYASAN_API } from "./api-configs";
import { BORROW_FLOW } from "./flow";

// Each module is its own chunk, so a case study only loads what it shows.
const Loading = () => <div className="h-[360px] rounded-md bg-wash" />;

const ErdExplorer = dynamic(() => import("./erd").then((m) => m.ErdExplorer), { loading: Loading });
const ApiPlayground = dynamic(() => import("./api").then((m) => m.ApiPlayground), { loading: Loading });
const StateFlow = dynamic(() => import("./flow").then((m) => m.StateFlow), { loading: Loading });
const PipelineRun = dynamic(() => import("./pipeline").then((m) => m.PipelineRun), { loading: Loading });
const MotionItEditor = dynamic(() => import("./motionit").then((m) => m.MotionItEditor), { loading: Loading });
const CvAudit = dynamic(() => import("./cvaudit").then((m) => m.CvAudit), { loading: Loading });
const PhishingLab = dynamic(() => import("@/components/ml/phishing").then((m) => m.PhishingLab), { loading: Loading });
const DigitRecognizerLab = dynamic(() => import("@/components/ml/digit").then((m) => m.DigitRecognizerLab), { loading: Loading });
const ModelEval = dynamic(() => import("@/components/ml/phishing").then((m) => m.ModelEval), { loading: Loading });
const DataExplorer = dynamic(() => import("@/components/ml/phishing").then((m) => m.DataExplorer), { loading: Loading });
const ComponentSystem = dynamic(() => import("./previews").then((m) => m.ComponentSystem), { loading: Loading });
const ChatDemo = dynamic(() => import("./previews").then((m) => m.ChatDemo), { loading: Loading });
const BemRoles = dynamic(() => import("./real").then((m) => m.BemRoles), { loading: Loading });
const PerantaraRealms = dynamic(() => import("./real").then((m) => m.PerantaraRealms), { loading: Loading });
const LspSchemes = dynamic(() => import("./real").then((m) => m.LspSchemes), { loading: Loading });
const HanaChat = dynamic(() => import("./real").then((m) => m.HanaChat), { loading: Loading });
const SignForgeDemo = dynamic(() => import("./real").then((m) => m.SignForgeDemo), { loading: Loading });
const Graph = dynamic(() => import("./real").then((m) => m.NamedGraph), { loading: Loading });
const GempaLive = dynamic(() => import("./gempa").then((m) => m.GempaLive), { loading: Loading });
const GempaPipeline = dynamic(() => import("./gempa").then((m) => m.GempaPipeline), { loading: Loading });
const SuitmediaBffLab = dynamic(() => import("./suitmedia").then((m) => m.SuitmediaBffLab), { loading: Loading });
const SuitmediaUiLab = dynamic(() => import("./suitmedia").then((m) => m.SuitmediaUiLab), { loading: Loading });
const ChiffonBranch = dynamic(() => import("./chiffon").then((m) => m.ChiffonBranch), { loading: Loading });
const LspFlow = dynamic(() => import("./lsp").then((m) => m.LspFlow), { loading: Loading });
const LspPleno = dynamic(() => import("./lsp").then((m) => m.LspPleno), { loading: Loading });
const GalleryView = dynamic(() => import("./gallery").then((m) => m.Gallery), { loading: Loading });

export function ShotGallery({ shots }: { shots: Shot[] }) {
  return <GalleryView shots={shots} />;
}

export function ModuleView({ module, locale = "en" }: { module: ModuleKey; locale?: "en" | "id" }) {
  switch (module) {
    case "motionit-editor":
      return <MotionItEditor />;
    case "cv-audit":
      return <CvAudit />;
    case "phishing-lab":
      return <PhishingLab />;
    case "digit-lab":
      return <DigitRecognizerLab />;
    case "model-eval":
      return <ModelEval />;
    case "data-explorer":
      return <DataExplorer />;
    case "api-predict":
      return <ApiPlayground {...PREDICT_API} live />;
    case "bem-roles":
      return <BemRoles />;
    case "erd-bem":
      return <ErdExplorer schema={SCHEMAS.bem} />;
    case "perantara-realms":
      return <PerantaraRealms />;
    case "component-system":
      return <ComponentSystem />;
    case "pipeline":
      return <PipelineRun />;
    case "erd-library":
      return <ErdExplorer schema={SCHEMAS.library} />;
    case "chiffon-branch":
      return <ChiffonBranch />;
    case "api-chiffon":
      return <ApiPlayground {...CHIFFON_API} />;
    case "lsp-flow":
      return <LspFlow />;
    case "lsp-pleno":
      return <LspPleno />;
    case "borrowing-flow":
      return <StateFlow config={BORROW_FLOW} />;
    case "erd-silaboe":
      return <ErdExplorer schema={SCHEMAS.silaboe} />;
    case "api-satusehat":
      return <ApiPlayground {...SATUSEHAT_API} />;
    case "architecture-yayasan":
      return <Graph name="yayasan" />;
    case "erd-yayasan":
      return <ErdExplorer schema={SCHEMAS.yayasan} />;
    case "api-yayasan":
      return <ApiPlayground {...YAYASAN_API} />;
    case "chat-idmc":
      return <ChatDemo />;
    case "lsp-schemes":
      return <LspSchemes />;
    case "hana-chat":
      return <HanaChat />;
    case "architecture-hana":
      return <Graph name="hana" />;
    case "erd-hana":
      return <ErdExplorer schema={SCHEMAS.hana} />;
    case "signforge-demo":
      return <SignForgeDemo />;
    case "gempa-live":
      return <GempaLive />;
    case "gempa-pipeline":
      return <GempaPipeline />;
    case "suitmedia-bff":
      return <SuitmediaBffLab locale={locale} />;
    case "suitmedia-ui":
      return <SuitmediaUiLab locale={locale} />;
  }
}
