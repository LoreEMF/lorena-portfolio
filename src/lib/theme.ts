export const themeKey = "portfolio-theme";

// Runs in the parser, before React and before the first paint. Only the
// known Sand value can override the server's Midnight default.
export const themeScript = `(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem("${themeKey}") === "sand") root.dataset.theme = "sand";
  } catch {}
  const meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.content = getComputedStyle(root).backgroundColor;
  document.head.append(meta);
})();`;

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "sand" ? "midnight" : "sand";
  root.dataset.theme = next;
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) meta.content = getComputedStyle(root).backgroundColor;
  try {
    localStorage.setItem(themeKey, next);
  } catch {
    // The root layout keeps the selection during client navigations.
  }
}
