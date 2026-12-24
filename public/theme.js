// Sets the theme before first paint. A separate file, so the security policy can block inline scripts.
window.__setTheme = function (dark) {
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#13071d" : "#fcfbfe";
};
(function () {
  var saved = null;
  try { saved = localStorage.getItem("cypel-theme"); } catch (e) {}
  window.__setTheme(saved !== "light");
})();
