/// <reference types="vite/client" />

type Theme = "dark" | "blue" | "light";

interface Window {
  /** Defined in public/theme.js so the theme is applied before first paint. */
  __setTheme: (theme: Theme) => void;
}
