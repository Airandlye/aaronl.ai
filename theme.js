/* Theme toggle controller — respects OS preference by default, saves manual choice */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function getEffectiveTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateAria() {
    var current = getEffectiveTheme();
    var next = current === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    btn.setAttribute("title", "Switch to " + next + " theme");
  }

  btn.addEventListener("click", function () {
    var next = getEffectiveTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("aaronl-theme", next);
    } catch (e) {}
    updateAria();
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", function () {
      try {
        if (!localStorage.getItem("aaronl-theme")) {
          root.removeAttribute("data-theme");
          updateAria();
        }
      } catch (e) {}
    });

  updateAria();
})();
