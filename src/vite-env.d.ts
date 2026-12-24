/// <reference types="vite/client" />

interface Window {
  /** Defined inline in index.html so the theme is applied before first paint. */
  __setTheme: (dark: boolean) => void;
}
