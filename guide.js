// ============================================================
// নির্দেশিকা পাতার JavaScript (ট্যাব ও ডার্ক মোড)
// ============================================================

var THEME_KEY = "hallFormTheme";

function setTheme(name) {
  document.documentElement.setAttribute("data-theme", name);
  document.getElementById("themeIcon").className = name === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  try { localStorage.setItem(THEME_KEY, name); } catch (error) { /* কিছু করার নেই */ }
}

function loadTheme() {
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (error) { saved = null; }
  if (saved !== "dark" && saved !== "light") {
    saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  setTheme(saved);
}

document.getElementById("themeBtn").addEventListener("click", function () {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".tab-panel");

function showTab(name) {
  for (var i = 0; i < tabs.length; i++) {
    var on = tabs[i].getAttribute("data-tab") === name;
    tabs[i].classList.toggle("active", on);
    tabs[i].setAttribute("aria-selected", on ? "true" : "false");
  }
  for (var j = 0; j < panels.length; j++) {
    panels[j].classList.toggle("active", panels[j].id === "tab-" + name);
  }
}

for (var t = 0; t < tabs.length; t++) {
  tabs[t].addEventListener("click", function () {
    var name = this.getAttribute("data-tab");
    showTab(name);
    try { history.replaceState(null, "", "#" + name); } catch (error) { /* কিছু করার নেই */ }
  });
}

loadTheme();
showTab(location.hash === "#admin" ? "admin" : "parent");
