// Everything about Rizwan that more than one page reads.
// Source: CV (Dec 2026) and Software Engineering Portfolio PDF.

export const profile = {
  name: "Ahmad Rizwan Hamka",
  short: "Rizwan Hamka",
  role: "Software engineer · ML · Motion",
  location: "Yogyakarta, Indonesia",
  timezone: "GMT+7",
  email: "ahmadrizwanhamkaa@gmail.com",
  phone: "+62 831-4985-0938",
  availability: "Open to a 4–5 month full-time internship from January 2027",
  cv: "/cv-ahmad-rizwan-hamka.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/rizwanhamka" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ahmad-rizwan-hamka" },
    { label: "Rizwan WORKS!", href: "https://rizwanworks.site" },
  ],
  education: {
    school: "Universitas Gadjah Mada, Vocational School",
    program: "D-IV Software Engineering Technology, DTEDI",
    period: "2024 – 2028 (expected)",
    gpa: "3.86",
    coursework: ["Software Construction & Evolution", "Data Mining & Model Deployment", "Web/Mobile Development", "Software Testing"],
  },
  // The four numbers a recruiter should leave with
  facts: [
    { value: "3.86", label: "GPA out of 4.00 at UGM" },
    { value: "14", label: "Software projects shipped or in production" },
    { value: "97.65%", label: "Accuracy of the deployed phishing model" },
    { value: "500+", label: "Motion, VFX and 3D deliveries since 2020" },
  ],
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "Python", "SQL", "Kotlin"] },
    { group: "Web & mobile", items: ["React", "Next.js", "Vue.js", "Laravel", "Express.js", "Flask", "Tailwind CSS", "Android"] },
    { group: "Data & ML", items: ["scikit-learn", "Pandas", "NumPy", "SciPy", "Ensembles & MLP", "Model deployment"] },
    { group: "DevOps & QA", items: ["Docker Compose", "GitHub Actions", "GHCR", "Prometheus", "Grafana", "PHPUnit", "Vitest", "Selenium"] },
    { group: "Data stores", items: ["PostgreSQL (Supabase)", "MySQL", "REST", "OpenAPI", "FHIR R4", "OAuth2"] },
    { group: "Design & motion", items: ["Figma", "After Effects", "Premiere Pro", "DaVinci Resolve", "Blender", "Unreal Engine"] },
  ],
} as const;

export type ExperienceItem = { period: string; role: string; org: string; note: string };

export const experience: ExperienceItem[] = [
  {
    period: "2020 – now",
    role: "Motion designer, VFX & 3D artist",
    org: "Rizwan WORKS! (freelance)",
    note: "500+ deliveries for IDX (BEI), KPEI, KSEI and Sribu x Daya, with After Effects scripts that automate the repetitive steps",
  },
  {
    period: "2024 – 2026",
    role: "Head of Media & Information (2026), staff (2024–2025)",
    org: "BEM KM SV UGM",
    note: "Led visual branding, publication strategy and a creative team shipping motion, video and web assets",
  },
  {
    period: "2025 – 2026",
    role: "Animator & video editor",
    org: "PIONIR Gadjah Mada · Humas SV UGM",
    note: "Event bumpers, motion graphics and animated publication assets",
  },
  {
    period: "2024 – 2025",
    role: "Chief leader",
    org: "VOCENTIC 2025",
    note: "Ran the event end to end: communication, cross-division coordination and creative direction",
  },
];

export const awards = [
  { title: "2nd winner and director", org: "GEMASTIK, National ICT Student Competition", year: "" },
  { title: "Mentored 3 teams to the PKM final", org: "Student Creativity Program", year: "" },
  { title: "1st winner", org: "BAZNAS National Zakat Agency competition", year: "" },
  { title: "2nd winner", org: "DAYA.ID video competition", year: "2025" },
  { title: "Favourite winner", org: "OJK Financial Services Authority video competition", year: "2025" },
];
