// Sets the theme before first paint. A separate file, so the security policy can block inline scripts.
// Themes: "blue" (dark blue, the default), "dark" (dark purple), "light".
window.__setTheme = function (theme) {
  var root = document.documentElement;
  root.classList.toggle("dark", theme !== "light");
  root.classList.toggle("blue", theme === "blue");
  document.querySelector('meta[name="theme-color"]').content =
    theme === "light" ? "#fcfbfe" : theme === "blue" ? "#071222" : "#13071d";
};
(function () {
  var saved = null;
  try { saved = localStorage.getItem("cypel-theme"); } catch (e) {}
  window.__setTheme(saved === "light" || saved === "dark" ? saved : "blue");
})();
