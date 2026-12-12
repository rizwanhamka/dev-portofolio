import EVAL from "./phishing-eval.json";

// Phishing demo data. Feature encoding follows the UCI Phishing Websites dataset:
// 1 legitimate, 0 suspicious, -1 phishing.
//
// The URL features below are a browser-side subset for the demo; the API extracts all 30.

export type FeatureValue = -1 | 0 | 1;

export type UrlFeature = {
  key: string;
  label: string;
  value: FeatureValue;
  why: string;
  weight: number;
};

const SHORTENERS = /(^|\.)(bit\.ly|goo\.gl|tinyurl\.com|t\.co|ow\.ly|is\.gd|s\.id|cutt\.ly|rb\.gy|shorturl\.at)$/i;
const RISKY_TLD = /\.(xyz|top|tk|ml|ga|cf|gq|click|zip|work|rest|icu|buzz|cam)$/i;
const LURES = /(login|signin|verify|verifikasi|update|secure|account|akun|wallet|confirm|bank|bca|bri|bni|mandiri|paypal|dana|ovo)/i;

export function extractFeatures(raw: string): { host: string; features: UrlFeature[] } | null {
  const input = raw.trim();
  if (!input) return null;
  let url: URL;
  try {
    url = new URL(/^[a-z]+:\/\//i.test(input) ? input : `http://${input}`);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  const full = input;
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith("[");
  const dots = host.replace(/^www\./, "").split(".").length - 2;
  const hasLure = LURES.test(host + url.pathname);
  const brandInHost = LURES.test(host.split(".").slice(0, -2).join("."));

  const f: UrlFeature[] = [
    {
      key: "having_IP_Address",
      label: "IP address as host",
      value: isIp ? -1 : 1,
      why: isIp ? "The host is a raw IP, not a domain" : "Uses a domain name",
      weight: 2.2,
    },
    {
      key: "URL_Length",
      label: "URL length",
      value: full.length < 54 ? 1 : full.length <= 75 ? 0 : -1,
      why: `${full.length} characters`,
      weight: 0.9,
    },
    {
      key: "Shortining_Service",
      label: "Shortening service",
      value: SHORTENERS.test(host) ? -1 : 1,
      why: SHORTENERS.test(host) ? "Shortened links hide the destination" : "No shortener",
      weight: 3.6,
    },
    {
      key: "having_At_Symbol",
      label: "@ in the URL",
      value: full.includes("@") ? -1 : 1,
      why: full.includes("@") ? "Browsers ignore everything before @" : "No @ symbol",
      weight: 1.6,
    },
    {
      key: "double_slash_redirecting",
      label: "Redirect with //",
      value: full.lastIndexOf("//") > 7 ? -1 : 1,
      why: full.lastIndexOf("//") > 7 ? "A second // can redirect elsewhere" : "No hidden redirect",
      weight: 1.1,
    },
    {
      key: "Prefix_Suffix",
      label: "Dash in domain",
      value: host.includes("-") ? -1 : 1,
      why: host.includes("-") ? "Dashes often fake a brand, like secure-bank" : "No dash",
      weight: 1.8,
    },
    {
      key: "having_Sub_Domain",
      label: "Subdomains",
      value: isIp ? 1 : dots <= 0 ? 1 : dots === 1 ? 0 : -1,
      why: isIp ? "Not applicable" : `${Math.max(0, dots)} beyond the domain`,
      weight: 1.3,
    },
    {
      key: "SSLfinal_State",
      label: "HTTPS",
      value: url.protocol === "https:" ? 1 : -1,
      why: url.protocol === "https:" ? "Served over HTTPS. The API also checks issuer and age" : "Plain HTTP",
      weight: 2.6,
    },
    {
      key: "HTTPS_token",
      label: "'https' inside the domain",
      value: /https/.test(host) ? -1 : 1,
      why: /https/.test(host) ? "Pretends to be secure in the name" : "Clean",
      weight: 1.2,
    },
    {
      key: "safeguard_tld",
      label: "Risky top-level domain",
      value: RISKY_TLD.test(host) ? -1 : 1,
      why: RISKY_TLD.test(host) ? "Cheap TLD common in campaigns" : "Common TLD",
      weight: 1.5,
    },
    {
      key: "safeguard_lure",
      label: "Lure words",
      value: brandInHost ? -1 : hasLure ? 0 : 1,
      why: brandInHost ? "Brand or login words in the domain" : hasLure ? "Login words in the path" : "None found",
      weight: 1.7,
    },
  ];
  return { host, features: f };
}

/** Stand-in scorer: a logistic model over the encoded features. */
export function score(features: UrlFeature[]) {
  const z = -4.1 + features.reduce((s, f) => s + f.weight * (f.value === -1 ? 1 : f.value === 0 ? 0.45 : 0), 0);
  return 1 / (1 + Math.exp(-z));
}

export const EXAMPLES = [
  "https://ugm.ac.id",
  "http://secure-login-bca.verify-akun.xyz/update",
  "https://bit.ly/3xYzQ2",
  "http://192.168.10.4/paypal/signin",
];

/* Evaluation ------------------------------------------------------------------------------- */
// Real numbers: train.py's HistGradientBoostingClassifier (max_iter=250, learning_rate=0.06,
// max_leaf_nodes=63, random_state=42) retrained on phishing_dataset.csv with the same stratified
// 80/20 split (random_state=42). Reproduces 97.65% accuracy, ROC-AUC 0.99753, Brier 0.01754.

export const TEST = EVAL.test as { legit: number; phish: number };

/** Confusion counts at a decision threshold (0.05..0.95), phishing as the positive class. */
export function confusionAt(threshold: number) {
  const key = String(Math.min(95, Math.max(5, Math.round(threshold * 100))));
  const [tn, fp, fn, tp] = (EVAL.conf as Record<string, number[]>)[key];
  const total = tn + fp + fn + tp;
  return {
    tp,
    tn,
    fp,
    fn,
    accuracy: (tp + tn) / total,
    precision: tp / Math.max(1, tp + fp),
    recall: tp / Math.max(1, tp + fn),
    fpr: fp / Math.max(1, fp + tn),
  };
}

export function rocCurve() {
  return (EVAL.roc as number[][]).map(([fpr, tpr]) => ({ fpr, tpr }));
}

// Reliability diagram: mean predicted probability vs observed share of phishing per bin
export const CALIBRATION = EVAL.cal as { p: number; o: number; n: number }[];

// From SLIDE_NOTES.md: holdout 80/20 benchmark of the three generations
export const MODELS = [
  { name: "Decision tree (notebook baseline)", acc: 0.9715, f1: 0.9745, auc: 0.98047, brier: 0.02479, size: "~20 KB", load: "1.7 ms", ms: 2.2 },
  { name: "Ensemble RF + ET + GB, calibrated", acc: 0.9742, f1: 0.977, auc: 0.99724, brier: 0.01992, size: "166.8 MiB", load: "1,161.5 ms", ms: 993.4 },
  { name: "HistGradientBoosting (shipped)", acc: 0.9765, f1: 0.9791, auc: 0.99753, brier: 0.01754, size: "636.1 KB", load: "79.0 ms", ms: 12.8, chosen: true },
];

const LABELS: Record<string, string> = {
  url_of_anchor: "Anchor URLs",
  sslfinal_state: "SSL state",
  web_traffic: "Web traffic",
  prefix_suffix: "Dash in domain",
  links_in_tags: "Links in tags",
  having_sub_domain: "Subdomains",
  links_pointing_to_page: "Inbound links",
  age_of_domain: "Domain age",
};

// Permutation importance on the test split (5 repeats) and value shares per class in the full dataset
export const IMPORTANCE = (EVAL.imp as { key: string; imp: number; legit: number[]; phish: number[] }[]).map((i) => ({
  ...i,
  label: LABELS[i.key] ?? i.key,
}));
