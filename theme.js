/* Sanzo Wada 12-plate radial fan & book-flip controller — defaults to No. 245 */
(function () {
  var ORDER = ["339", "343", "243", "263", "279", "321", "318", "245", "340", "255", "325", "288"];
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
  var buttons = document.querySelectorAll(".wada-leaf[data-plate]");
  var caption = document.getElementById("wada-caption");
  var counter = document.getElementById("wada-count");
  var prevBtn = document.getElementById("wada-prev");
  var nextBtn = document.getElementById("wada-next");

  function setPlate(plate, save) {
    var key = PLATES[plate] ? plate : "245";
    var idx = ORDER.indexOf(key);
    if (idx === -1) {
      key = "245";
      idx = 7;
    }
    root.setAttribute("data-wada", key);
    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-plate") === key;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (caption) {
      caption.textContent = "No. " + key + " — " + PLATES[key];
    }
    if (counter) {
      var num = idx + 1;
      counter.textContent = (num < 10 ? "0" + num : String(num)) + "/12";
    }
    if (save) {
      try {
        localStorage.setItem("aaronl-wada-v2", key);
      } catch (e) {}
    }
  }

  function stepPlate(delta) {
    var current = root.getAttribute("data-wada") || "245";
    var idx = ORDER.indexOf(current);
    if (idx === -1) idx = 7;
    var nextKey = ORDER[(idx + delta + ORDER.length) % ORDER.length];
    setPlate(nextKey, true);
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setPlate(btn.getAttribute("data-plate"), true);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function () { stepPlate(-1); });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () { stepPlate(1); });
  }

  var initial = root.getAttribute("data-wada") || "245";
  setPlate(initial, false);
})();
