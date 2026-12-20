/* Sanzo Wada 12-plate theme controller (6 Light + 6 Dark) — defaults to No. 339 */
(function () {
  var PLATES = {
    "339": "Light · Ochraceous Salmon · English Red · Light Glaucous Blue · Violet Blue",
    "343": "Light · Ivory Buff · Burnt Sienna · Deep Grayish Olive · Vandar Poel's Blue",
    "243": "Light · Ivory Buff · Raw Sienna · Olive Green · Slate Color",
    "263": "Light · Turquoise Green · Pinkish Cinnamon · Burnt Sienna · Slate Color",
    "279": "Light · Ecru · Vinaceous Cinnamon · Raw Sienna · Dark Tyrian Blue",
    "321": "Light · Sulpher Yellow · Salvia Blue · Light Brown Drab · Deep Slate Olive",
    "318": "Dark · Light Brownish Olive · Blackish Olive · Dusky Green · Deep Slate Green",
    "245": "Dark · Carmine Red · Oil Green · Slate Color · Dark Tyrian Blue",
    "340": "Dark · Peach Red · Sea Green · Neutral Gray · Black",
    "255": "Dark · Raw Sienna · Pyrite Yellow · Calamine Blue · Black",
    "325": "Dark · Eugenia Red · Naples Yellow · Yellow Ocher · Deep Slate Green",
    "288": "Dark · Yellow Orange · Sepia · Taupe Brown · Black"
  };

  var root = document.documentElement;
  var buttons = document.querySelectorAll(".wada-option[data-plate]");
  var caption = document.getElementById("wada-caption");

  function setPlate(plate, save) {
    var key = PLATES[plate] ? plate : "339";
    root.setAttribute("data-wada", key);
    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-plate") === key;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (caption) {
      caption.textContent = "No. " + key + " — " + PLATES[key];
    }
    if (save) {
      try {
        localStorage.setItem("aaronl-wada", key);
      } catch (e) {}
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setPlate(btn.getAttribute("data-plate"), true);
    });
  });

  var initial = root.getAttribute("data-wada") || "339";
  setPlate(initial, false);
})();
