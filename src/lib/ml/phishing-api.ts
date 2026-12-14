// Client for the deployed phishing detector on Hugging Face Spaces (Flask + flask-cors).
// POST /predict { url } → verdict, confidence 0–100, risk level and all 30 UCI features.

export const PHISH_API = "https://riizwnn-phising-detector-api.hf.space";

export type PhishResponse = {
  url: string;
  prediction: "PHISHING" | "LEGITIMATE";
  is_phishing: boolean;
  confidence: number;
  risk_level: "HIGH" | "MEDIUM" | "LOW";
  feature_count: { safe: number; warning: number; suspicious: number };
  suspicious_features: string[];
  warning_features: string[];
  features: Record<string, -1 | 0 | 1>;
};

/** A sleeping Space can take ~30 s to wake; past this the demo falls back to the in-browser estimate. */
export async function predict(url: string, timeoutMs = 25_000): Promise<{ data: PhishResponse; ms: number }> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const t0 = performance.now();
  try {
    const res = await fetch(`${PHISH_API}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
      signal: ctrl.signal,
    });
    const data = await res.json();
    if (!res.ok || data.error) throw new Error(data.error ?? `HTTP ${res.status}`);
    return { data, ms: Math.round(performance.now() - t0) };
  } finally {
    clearTimeout(timer);
  }
}

// The API returns 0 for these on every URL: they need page content or third-party ranks it does not fetch.
export const NOT_MEASURED = new Set([
  "url_of_anchor",
  "links_in_tags",
  "sfh",
  "redirect",
  "web_traffic",
  "page_rank",
  "google_index",
  "links_pointing_to_page",
  "statistical_report",
]);

/** label, then what -1 / 0 / 1 mean for this feature */
export const FEATURE_TEXT: Record<string, [string, string, string, string]> = {
  having_ip_address: ["IP address as host", "The host is a raw IP, not a domain", "An IP-like pattern sits in the link", "Uses a domain name"],
  url_length: ["URL length", "Over 75 characters, long enough to hide the real domain", "54 to 75 characters", "Under 54 characters"],
  shortining_service: ["Link shortener", "A shortener hides where the link goes", "", "Not a shortened link"],
  having_at_symbol: ["@ in the link", "Browsers ignore everything before @", "", "No @ trick"],
  double_slash_redirecting: ["// redirect", "A // mid-link can send you elsewhere", "", "No mid-link redirect"],
  prefix_suffix: ["Hyphen in domain", "Hyphenated domains often imitate brands", "", "No hyphen in the domain"],
  having_sub_domain: ["Subdomains", "Many dots, a common disguise", "One extra subdomain", "Plain domain"],
  sslfinal_state: ["HTTPS certificate", "No valid HTTPS", "HTTPS from an issuer that is not widely trusted", "Valid HTTPS"],
  domain_registration_length: ["Registration length", "Registered for a year or less", "WHOIS did not answer", "Registered for over a year"],
  favicon: ["Favicon origin", "Icon loads from another domain", "", "Icon from the same domain"],
  port: ["Port", "Uses a non-standard port", "", "Standard port"],
  https_token: ["“https” in the domain", "The word https is part of the host name", "", "No fake https in the host"],
  request_url: ["External resources", "Most resources load from other domains", "Some resources load from other domains", "Resources load from the same domain"],
  url_of_anchor: ["Anchor targets", "", "Not measured by the API", ""],
  links_in_tags: ["Links in meta, script and link tags", "", "Not measured by the API", ""],
  sfh: ["Form handler", "", "Not measured by the API", ""],
  submitting_to_email: ["Form posts to email", "A form sends data to an email address", "", "No mailto: form"],
  abnormal_url: ["Host in URL", "The URL does not match its host record", "", "Host matches"],
  redirect: ["Redirect count", "", "Not measured by the API", ""],
  on_mouseover: ["Status bar tricks", "The page rewrites the status bar", "", "No onmouseover trick"],
  rightclick: ["Right click disabled", "The page blocks right click", "", "Right click works"],
  popupwindow: ["Pop-up with text field", "A pop-up asks for input", "", "No pop-up form"],
  iframe: ["Invisible iframe", "Uses a hidden iframe", "", "No hidden iframe"],
  age_of_domain: ["Domain age", "Younger than six months", "WHOIS did not answer", "Older than six months"],
  dnsrecord: ["DNS record", "No DNS record found", "", "DNS record exists"],
  web_traffic: ["Web traffic rank", "", "Not measured by the API", ""],
  page_rank: ["PageRank", "", "Not measured by the API", ""],
  google_index: ["Google index", "", "Not measured by the API", ""],
  links_pointing_to_page: ["Inbound links", "", "Not measured by the API", ""],
  statistical_report: ["Blocklist reports", "", "Not measured by the API", ""],
};

export function describe(key: string, v: -1 | 0 | 1) {
  const t = FEATURE_TEXT[key] ?? [key, "", "", ""];
  return { label: t[0], why: v === -1 ? t[1] : v === 0 ? t[2] : t[3] };
}
