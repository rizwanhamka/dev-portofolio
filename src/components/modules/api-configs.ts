import type { Endpoint } from "./api";

// Response shapes follow each API. Identifiers and values are made up.

export const PREDICT_API: { base: string; endpoints: Endpoint[] } = {
  base: "https://riizwnn-phising-detector-api.hf.space",
  // Sent live to the Space. These recorded responses only show if it cannot be reached
  endpoints: [
    {
      id: "predict-safe",
      method: "POST",
      path: "/predict",
      summary: "A known-good URL",
      body: { url: "https://www.google.com" },
      ms: 90,
      status: 200,
      response: () => ({
        url: "https://www.google.com",
        prediction: "LEGITIMATE",
        is_phishing: false,
        confidence: 0.0,
        risk_level: "LOW",
        suspicious_features: [],
      }),
    },
    {
      id: "predict-ip",
      method: "POST",
      path: "/predict",
      summary: "IP-based phishing URL",
      body: { url: "http://192.0.2.15/login-verify-account-https" },
      ms: 110,
      status: 200,
      response: () => ({
        url: "http://192.0.2.15/login-verify-account-https",
        prediction: "PHISHING",
        is_phishing: true,
        confidence: 92.0,
        risk_level: "HIGH",
        note: "hard_rule_check fired: five or more red flags",
        suspicious_features: ["having_ip_address", "having_sub_domain", "sslfinal_state", "request_url"],
      }),
    },
    {
      id: "predict-lookalike",
      method: "POST",
      path: "/predict",
      summary: "Lookalike domain, caught by the model alone",
      body: { url: "https://login-bca-verify.example.com/auth" },
      ms: 120,
      status: 200,
      response: () => ({
        url: "https://login-bca-verify.example.com/auth",
        prediction: "PHISHING",
        is_phishing: true,
        confidence: 99.32,
        risk_level: "HIGH",
        suspicious_features: ["prefix_suffix", "sslfinal_state", "dnsrecord"],
      }),
    },
    {
      id: "predict-missing",
      method: "POST",
      path: "/predict",
      summary: "No URL in the body",
      body: {},
      ms: 30,
      status: 400,
      response: () => ({ error: "url required" }),
    },
  ],
};

export const SATUSEHAT_API: { base: string; endpoints: Endpoint[] } = {
  base: "http://localhost:5000",
  endpoints: [
    {
      id: "token",
      method: "POST",
      path: "/oauth/token",
      summary: "Client credentials → access token",
      body: { grant_type: "client_credentials" },
      issuesToken: true,
      ms: 320,
      status: 200,
      response: ({ token }) => ({ access_token: token, token_type: "Bearer", expires_in: 14399, cached: false }),
    },
    {
      id: "patient",
      method: "GET",
      path: "/fhir/Patient?identifier=nik|3404xxxxxxxx0001",
      summary: "Search a patient by NIK",
      auth: true,
      ms: 260,
      status: 200,
      response: () => ({
        resourceType: "Bundle",
        type: "searchset",
        total: 1,
        entry: [
          {
            resource: {
              resourceType: "Patient",
              id: "P02478375538",
              identifier: [{ system: "https://fhir.kemkes.go.id/id/nik", value: "3404xxxxxxxx0001" }],
              name: [{ use: "official", text: "Pasien Contoh" }],
              gender: "female",
              birthDate: "1998-04-12",
            },
          },
        ],
      }),
    },
    {
      id: "encounter",
      method: "POST",
      path: "/fhir/Encounter",
      summary: "Create an outpatient encounter",
      auth: true,
      body: { patient_id: "P02478375538", practitioner_id: "10009880728", location_id: "poli-umum-01", period_start: "2027-01-18T09:00:00+07:00" },
      ms: 410,
      status: 201,
      response: () => ({
        resourceType: "Encounter",
        id: "e6d1c9a2-4b7f-4f2e-9d55-1a0c7b2f3e44",
        status: "arrived",
        class: { system: "http://terminology.hl7.org/CodeSystem/v3-ActCode", code: "AMB", display: "ambulatory" },
        subject: { reference: "Patient/P02478375538" },
        period: { start: "2027-01-18T09:00:00+07:00" },
      }),
    },
  ],
};

export const YAYASAN_API: { base: string; endpoints: Endpoint[] } = {
  base: "https://matholiulhuda-api.vercel.app", // TODO(real): API base URL
  endpoints: [
    {
      id: "news",
      method: "GET",
      path: "/api/news?unit=pesantren&limit=2",
      summary: "Latest news for one unit",
      ms: 90,
      status: 200,
      response: () => ({
        data: [
          { id: 128, title: "Wisuda tahfidz angkatan 12", unit: "pesantren", published_at: "2026-12-02", cover: "/uploads/wisuda-12.webp" },
          { id: 126, title: "Jadwal libur semester ganjil", unit: "pesantren", published_at: "2026-11-27", cover: "/uploads/libur.webp" },
        ],
        meta: { page: 1, limit: 2, total: 41 },
      }),
    },
    {
      id: "admission",
      method: "GET",
      path: "/api/admissions/PPDB-27-0419",
      summary: "Admission status for a parent",
      ms: 110,
      status: 200,
      response: () => ({
        id: "PPDB-27-0419",
        unit: "MTs",
        applicant: "Calon santri",
        status: "documents_verified",
        steps: [
          { key: "registered", done: true },
          { key: "documents_verified", done: true },
          { key: "test_scheduled", done: false },
          { key: "announced", done: false },
        ],
      }),
    },
    {
      id: "post-admission",
      method: "POST",
      path: "/api/admissions",
      summary: "Submit a new registration",
      body: { unit: "MA", applicant_name: "Calon santri", parent_phone: "08xx-xxxx-xxxx" },
      ms: 180,
      status: 201,
      response: () => ({ id: "PPDB-27-0420", status: "registered", next: "Upload documents in the app" }),
    },
  ],
};

// Chiffon: paths and fields from the fetch calls in fe-tokoroti's Blade views; values are sample data
export const CHIFFON_API: { base: string; endpoints: Endpoint[] } = {
  base: "{API_URL}",
  endpoints: [
    {
      id: "login",
      method: "POST",
      path: "/login",
      summary: "Exchange credentials for a token and role",
      body: { username: "kasir.wonosari", password: "••••••••" },
      issuesToken: true,
      ms: 180,
      status: 200,
      response: ({ token }) => ({ token, admin: false }),
    },
    {
      id: "dashboard",
      method: "GET",
      path: "/branch/dashboard",
      summary: "Counts for the branch hero card",
      auth: true,
      ms: 120,
      status: 200,
      response: () => ({ branch_product_count: 14, branch_product_history_count: 382, branch_expense_history_count: 96 }),
    },
    {
      id: "products",
      method: "GET",
      path: "/branch/products",
      summary: "Products with this branch's price",
      auth: true,
      ms: 140,
      status: 200,
      response: () => ({
        data: [
          { id: 1, product: { id: 1, name: "Chiffon Pandan", price: 65000 }, branch_price: 65000 },
          { id: 2, product: { id: 2, name: "Chiffon Cokelat", price: 70000 }, branch_price: 72000 },
        ],
        current_page: 1,
        last_page: 1,
      }),
    },
    {
      id: "history",
      method: "POST",
      path: "/branch/histories/products",
      summary: "Record a sale",
      auth: true,
      body: { date: "2026-12-12", shift: "pagi", product_id: 2, transaction_type: "pesanan", quantity: 12, discount_percent: 10, discount_price: 0, description: "Arisan RT 04" },
      ms: 160,
      status: 201,
      response: () => ({ id: 383, product_price: 72000, quantity: 12, discount_percent: 10, discount_price: 0, total: 777600 }),
    },
    {
      id: "labarugi",
      method: "GET",
      path: "/branch/labarugi?start_date=2026-12-01&end_date=2026-12-31",
      summary: "Profit and loss for a period",
      auth: true,
      ms: 220,
      status: 200,
      response: () => ({
        branch_name: "CABANG WONOSARI",
        products: [
          { name: "Chiffon Pandan", income: 5850000 },
          { name: "Chiffon Cokelat", income: 4377600 },
        ],
        total_income: 10227600,
        expenses: [{ name: "Tepung terigu", nominal: 2400000 }],
        total_expense: 2400000,
      }),
    },
  ],
};
