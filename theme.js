/* Sanzo Wada 12-plate theme controller — defaults to Plate No. 339 */
(function () {
  var PLATES = {
    "339": "Ochraceous Salmon · English Red · Light Glaucous Blue · Violet Blue",
    "343": "Ivory Buff · Burnt Sienna · Deep Grayish Olive · Vandar Poel's Blue",
    "243": "Ivory Buff · Raw Sienna · Olive Green · Slate Color",
    "249": "Ecru · Olive Ocher · Hay's Russet · Dark Medici Blue",
    "263": "Turquoise Green · Pinkish Cinnamon · Burnt Sienna · Slate Color",
    "268": "Nile Blue · Light Brown Drab · Raw Sienna · Deep Slate Olive",
    "271": "Cobalt Green · Green Blue · Pomegranate Purple · Deep Slate Green",
    "279": "Ecru · Vinaceous Cinnamon · Raw Sienna · Dark Tyrian Blue",
    "296": "Sulpher Yellow · Ochraceous Salmon · Pale Raw Umber · Slate Color",
    "302": "Nile Blue · Cream Yellow · Ecru · Antwerp Blue",
    "310": "Sulpher Yellow · Pinkish Cinnamon · Olive · Deep Slate Olive",
    "321": "Sulpher Yellow · Salvia Blue · Light Brown Drab · Deep Slate Olive"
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
