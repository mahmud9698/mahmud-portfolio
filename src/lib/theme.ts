// Theme logic shared by layout.tsx (early script) and ThemeToggle.tsx (button).

export const THEME_KEY = "theme";

/*
  This script runs in <head> BEFORE the page is painted:
  1. Read the user's choice from localStorage (if they've clicked the toggle before)
  2. If there is none, follow the OS setting (prefers-color-scheme)
  3. Set <html data-theme="light|dark">
  Because it runs early, there's no white "flash" when opening the site in dark mode.
  (Written as a string because it's inlined straight into the HTML, not bundled by React.)
*/
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// TypeScript version of the same logic, for use in components
export function applyPreferredTheme() {
  let theme = localStorage.getItem(THEME_KEY);
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
}
