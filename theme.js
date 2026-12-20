/* Theme toggle controller — defaults to daylight pastel palette, saves manual dark/light choice */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function getEffectiveTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateAria() {
    var next = getEffectiveTheme() === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", "Switch to " + next + " palette");
    btn.setAttribute("title", "Switch to " + next + " palette");
  }

  btn.addEventListener("click", function () {
    var next = getEffectiveTheme() === "dark" ? "light" : "dark";
    if (next === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("aaronl-theme", next);
    } catch (e) {}
    updateAria();
  });

  updateAria();
})();
