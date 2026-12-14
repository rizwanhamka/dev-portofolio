// The site's sections, shared by the header and the dock
export const NAV = [
  { href: "/#work", label: "Work", match: (p: string) => p === "/" || p.startsWith("/work") },
  { href: "/lab", label: "Lab", match: (p: string) => p.startsWith("/lab") },
  { href: "/motion", label: "Motion", match: (p: string) => p.startsWith("/motion") },
  { href: "/system", label: "System", match: (p: string) => p.startsWith("/system") },
  { href: "/resume", label: "Résumé", match: (p: string) => p.startsWith("/resume") },
];
