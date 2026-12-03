// Logic theme dikongsi oleh layout.tsx (script awal) dan ThemeToggle.tsx (button).

export const THEME_KEY = "theme";

/*
  Script ni run dalam <head> SEBELUM page dilukis:
  1. Ambil pilihan user dari localStorage (kalau pernah klik toggle)
  2. Kalau takde, ikut setting OS (prefers-color-scheme)
  3. Set <html data-theme="light|dark">
  Sebab dia run awal, takde "flash" putih bila buka website dalam dark mode.
  (Ditulis sebagai string sebab dia diletak terus dalam HTML, bukan di-bundle oleh React.)
*/
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// Versi TypeScript logic yang sama, untuk guna dalam component
export function applyPreferredTheme() {
  let theme = localStorage.getItem(THEME_KEY);
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
}
