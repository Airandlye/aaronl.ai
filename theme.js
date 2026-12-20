/* Sanzo Wada 12-plate rotating radial dial controller — defaults to No. 245 centered,
   tucks into a compact top peek when idle, and pops out on hover / focus / tap. */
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
  var slot = document.getElementById("wada-dial-slot");
  var picker = document.getElementById("wada-picker");
  var stage = document.getElementById("wada-dial-stage");
  var rotor = document.getElementById("wada-rotor");
  var caption = document.getElementById("wada-caption");
  if (!rotor) return;

  var baseButtons = Array.prototype.slice.call(rotor.querySelectorAll(".wada-leaf[data-plate]"));
  baseButtons.forEach(function (btn, i) {
    btn.style.setProperty("--i", String(i));
    btn.setAttribute("data-spoke", String(i));
  });

  // Clone the 12 plates once (24 spokes * 15deg = 360deg) for seamless endless rotation
  baseButtons.forEach(function (btn, i) {
    var clone = btn.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    clone.setAttribute("tabindex", "-1");
    clone.style.setProperty("--i", String(i + 12));
    clone.setAttribute("data-spoke", String(i + 12));
    rotor.appendChild(clone);
  });

  var allSpokes = Array.prototype.slice.call(rotor.querySelectorAll(".wada-leaf[data-spoke]"));
  var rotorDeg = 0;

  // Peek-and-pop-out open/close state machine
  var isOpen = false;
  var closeTimer = null;
  var down = false;
  var dragging = false;
  var justOpenedTouch = false;

  function setOpen(open) {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    isOpen = open;
    if (slot) {
      slot.classList.toggle("is-open", open);
    }
  }

  function scheduleClose(delay) {
    if (down || dragging) return;
    if (slot && slot.contains(document.activeElement) && document.activeElement !== document.body) {
      // Only keep open on keyboard focus if focus-visible, not after a mouse click
      if (document.activeElement.matches && document.activeElement.matches(":focus-visible")) {
        return;
      }
    }
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      if (!down && !dragging) {
        setOpen(false);
      }
    }, delay);
  }

  if (picker && slot) {
    picker.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        setOpen(true);
      }
    });

    picker.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        scheduleClose(110);
      }
    });

    slot.addEventListener("focusin", function () {
      setOpen(true);
    });

    slot.addEventListener("focusout", function (e) {
      if (!slot.contains(e.relatedTarget)) {
        if (!picker.matches(":hover")) {
          scheduleClose(80);
        }
      }
    });

    document.addEventListener("pointerdown", function (e) {
      if (isOpen && !picker.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) {
        setOpen(false);
        if (slot.contains(document.activeElement)) {
          document.activeElement.blur();
        }
      }
    });
  }

  function normDeg(d) {
    var m = ((d + 180) % 360 + 360) % 360 - 180;
    return m === -180 ? 180 : m;
  }

  function applyState(key, save) {
    root.setAttribute("data-wada", key);
    rotor.style.setProperty("--rotor-deg", rotorDeg + "deg");

    baseButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-plate") === key ? "true" : "false");
    });

    allSpokes.forEach(function (spoke, s) {
      var world = Math.abs(normDeg((7 - s) * 15 + rotorDeg));
      if (world < 7.5) {
        spoke.setAttribute("data-center", "true");
      } else {
        spoke.removeAttribute("data-center");
      }
    });

    if (caption && PLATES[key]) {
      caption.textContent = "No. " + key + " — " + PLATES[key];
    }
    if (save) {
      try {
        localStorage.setItem("aaronl-wada-v2", key);
      } catch (e) {}
    }
  }

  function rotateToSpoke(s, animate, save) {
    var world = normDeg((7 - s) * 15 + rotorDeg);
    rotorDeg -= world;
    var key = allSpokes[s].getAttribute("data-plate");
    if (!animate) {
      rotor.classList.add("no-anim");
      applyState(key, save);
      void rotor.offsetWidth;
      rotor.classList.remove("no-anim");
    } else {
      applyState(key, save);
    }
  }

  function rotateToPlateNearest(plate, animate, save) {
    var key = PLATES[plate] ? plate : "245";
    var idx = ORDER.indexOf(key);
    if (idx === -1) idx = 7;
    var w1 = Math.abs(normDeg((7 - idx) * 15 + rotorDeg));
    var w2 = Math.abs(normDeg((7 - (idx + 12)) * 15 + rotorDeg));
    rotateToSpoke(w1 <= w2 ? idx : idx + 12, animate, save);
  }

  var suppressClick = false;

  allSpokes.forEach(function (spoke, s) {
    spoke.addEventListener("click", function (e) {
      if (suppressClick || justOpenedTouch) {
        justOpenedTouch = false;
        e.preventDefault();
        return;
      }
      setOpen(true);
      rotateToSpoke(s, true, true);
    });
  });

  // Keyboard arrow navigation
  rotor.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    setOpen(true);
    var step = e.key === "ArrowRight" ? 1 : -1;
    rotorDeg += step * 15;
    var notch = ((7 + Math.round(rotorDeg / 15)) % 12 + 12) % 12;
    var key = ORDER[notch];
    applyState(key, true);
    if (baseButtons[notch]) baseButtons[notch].focus();
  });

  // Tactile drag / swipe-to-spin support (bottom of wheel moves with pointer)
  if (stage) {
    var startX = 0;
    var startDeg = 0;

    stage.addEventListener("pointerdown", function (e) {
      if (e.button && e.button !== 0) return;
      if (!isOpen && e.pointerType === "touch") {
        justOpenedTouch = true;
      } else {
        justOpenedTouch = false;
      }
      setOpen(true);
      down = true;
      dragging = false;
      startX = e.clientX;
      startDeg = rotorDeg;
    });

    stage.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 6) {
        dragging = true;
        justOpenedTouch = false;
        suppressClick = true;
        rotor.classList.add("is-dragging");
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (!dragging) return;
      rotorDeg = startDeg - dx * 0.36;
      var notch = ((7 + Math.round(rotorDeg / 15)) % 12 + 12) % 12;
      applyState(ORDER[notch], false);
    });

    var endDrag = function (e) {
      if (!down) return;
      down = false;
      if (!dragging) return;
      dragging = false;
      rotor.classList.remove("is-dragging");
      try { stage.releasePointerCapture(e.pointerId); } catch (err) {}
      rotorDeg = Math.round(rotorDeg / 15) * 15;
      var notch = ((7 + Math.round(rotorDeg / 15)) % 12 + 12) % 12;
      applyState(ORDER[notch], true);
      if (e.pointerType === "mouse" && picker && !picker.matches(":hover")) {
        scheduleClose(140);
      }
      setTimeout(function () { suppressClick = false; }, 60);
    };

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
  }

  var initial = root.getAttribute("data-wada") || "245";
  rotateToPlateNearest(initial, false, false);
})();
