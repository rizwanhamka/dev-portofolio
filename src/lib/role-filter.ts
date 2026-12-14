// Filtering the home work grid by role from anywhere. On the home page the URL is updated in place
// and the grid told to re-read it; elsewhere it navigates and the grid reads the URL as it mounts.
export const ROLE_EVENT = "work:role";

export function showRole(role: string, navigate: (href: string) => void) {
  const href = `/?role=${role}#work`;
  if (window.location.pathname !== "/") return navigate(href);
  const url = new URL(window.location.href);
  url.searchParams.set("role", role);
  url.hash = "work";
  window.history.pushState(window.history.state, "", url);
  window.dispatchEvent(new Event(ROLE_EVENT));
  document.getElementById("work")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
