/* theme.js — Dark / Light горим, LocalStorage-д хадгална */
const THEME_KEY = "biligt-theme";

function getSavedTheme() {
  try { return localStorage.getItem(THEME_KEY) || "light"; }
  catch (e) { return "light"; }
}

function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);   // CSS-ийн [data-theme="dark"] ажиллана
  try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = t === "dark" ? "☀️" : "🌙";
}

setTheme(getSavedTheme());                                   // хуудас нээгдэхэд хадгалсан горимыг сэргээнэ

// Товчийг main.js дараа нь үүсгэдэг тул document дээр click-ийг сонсоно
document.addEventListener("click", function (e) {
  if (e.target.closest("#themeBtn")) {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  }
});