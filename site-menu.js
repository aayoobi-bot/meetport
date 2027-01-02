/* MeetPort hamburger menu: toggles the header dropdown; closes on outside click, Escape, or link tap. */
(function () {
  var btn = document.getElementById("siteMenuBtn");
  var drawer = document.getElementById("siteMenuDrawer");
  if (!btn || !drawer) return;
  function isOpen() { return btn.getAttribute("aria-expanded") === "true"; }
  function setOpen(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.hidden = !open;
  }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!isOpen());
  });
  document.addEventListener("click", function (e) {
    if (isOpen() && !drawer.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { setOpen(false); btn.focus(); }
  });
  drawer.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) setOpen(false);
  });
})();


/* MeetPort AI pin: drag to move on mobile and desktop; tap still opens the assistant. */
(function () {
  function init() {
  var fab = document.getElementById("conciergeFab");
  if (!fab) return;
  var KEY = "meetport_ai_pin_pos";
  var MARGIN = 8;
  var THRESHOLD = 7;
  var preferred = null;
  var current = null;
  var gesture = null;
  var suppressClick = false;
  var touchTap = false;

  function viewport() {
    return {
      w: document.documentElement.clientWidth || window.innerWidth,
      h: document.documentElement.clientHeight || window.innerHeight
    };
  }
  function finite(n) { return typeof n === "number" && isFinite(n); }
  function clamp(left, top) {
    var v = viewport();
    return {
      left: Math.min(Math.max(MARGIN, v.w - fab.offsetWidth - MARGIN), Math.max(MARGIN, left)),
      top: Math.min(Math.max(MARGIN, v.h - fab.offsetHeight - MARGIN), Math.max(MARGIN, top))
    };
  }
  function place(left, top) {
    current = clamp(left, top);
    fab.classList.add("is-moved");
    fab.style.setProperty("position", "fixed", "important");
    fab.style.setProperty("left", current.left + "px", "important");
    fab.style.setProperty("top", current.top + "px", "important");
    fab.style.setProperty("right", "auto", "important");
    fab.style.setProperty("bottom", "auto", "important");
  }
  function save() {
    if (!current) return;
    preferred = { left: current.left, top: current.top };
    try { window.localStorage.setItem(KEY, JSON.stringify(preferred)); } catch (e) {}
  }
  function restore() {
    var saved = null;
    try { saved = JSON.parse(window.localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (saved && finite(saved.left) && finite(saved.top)) {
      preferred = { left: saved.left, top: saved.top };
      place(preferred.left, preferred.top);
    } else {
      preferred = null;
      current = null;
      fab.classList.remove("is-moved");
      ["position", "left", "top", "right", "bottom"].forEach(function (p) { fab.style.removeProperty(p); });
    }
  }
  function reclamp() {
    if (gesture && gesture.dragging && current) {
      place(current.left, current.top);
    } else if (preferred) {
      place(preferred.left, preferred.top);
    }
  }

  fab.draggable = false;
  fab.addEventListener("dragstart", function (e) { e.preventDefault(); });
  fab.addEventListener("contextmenu", function (e) {
    if (suppressClick || (gesture && (gesture.dragging || gesture.type !== "mouse"))) e.preventDefault();
  });

  window.addEventListener("pointerdown", function (e) {
    if (!gesture) suppressClick = false;
  }, true);

  fab.addEventListener("pointerdown", function (e) {
    if (gesture || e.isPrimary === false) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    suppressClick = false;
    touchTap = false;
    var rect = fab.getBoundingClientRect();
    var cs = window.getComputedStyle(fab);
    var left = current ? current.left : parseFloat(cs.left);
    var top = current ? current.top : parseFloat(cs.top);
    gesture = {
      id: e.pointerId,
      type: e.pointerType,
      x: e.clientX,
      y: e.clientY,
      left: isFinite(left) ? left : rect.left,
      top: isFinite(top) ? top : rect.top,
      dragging: false
    };
    try { fab.setPointerCapture(e.pointerId); } catch (err) {}
  });

  function move(e) {
    if (!gesture || e.pointerId !== gesture.id) return;
    var dx = e.clientX - gesture.x;
    var dy = e.clientY - gesture.y;
    if (!gesture.dragging) {
      if (Math.sqrt(dx * dx + dy * dy) < THRESHOLD) return;
      gesture.dragging = true;
      suppressClick = true;
      fab.classList.add("is-dragging");
    }
    if (e.cancelable) e.preventDefault();
    place(gesture.left + dx, gesture.top + dy);
  }

  function finish(e) {
    if (!gesture || e.pointerId !== gesture.id) return;
    if (e.type === "pointerup") move(e);
    var dragged = gesture.dragging;
    if (e.type === "pointerup" && gesture.type === "touch") touchTap = !dragged;
    gesture = null;
    fab.classList.remove("is-dragging");
    if (dragged) {
      suppressClick = true;
      save();
    }
    try {
      if (fab.hasPointerCapture(e.pointerId)) fab.releasePointerCapture(e.pointerId);
    } catch (err) {}
  }

  fab.addEventListener("pointermove", move);
  fab.addEventListener("pointerup", finish);
  fab.addEventListener("pointercancel", finish);
  fab.addEventListener("lostpointercapture", finish);

  // Browsers can omit the native click for a touch tap shortly after dragging.
  // Activate the button once for a touch tap, and never after a drag.
  fab.addEventListener("touchend", function (e) {
    var tapped = touchTap;
    touchTap = false;
    if (!e.cancelable) return;
    if (tapped) {
      e.preventDefault();
      suppressClick = false;
      fab.click();
    } else if (suppressClick) {
      e.preventDefault();
    }
  }, { passive: false });
  fab.addEventListener("touchcancel", function () { touchTap = false; });

  window.addEventListener("click", function (e) {
    if (!suppressClick || !fab.contains(e.target)) return;
    // Keyboard activation remains available after a drag.
    if (e.detail === 0 && e.pointerType !== "touch") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    suppressClick = false;
  }, true);

  window.addEventListener("resize", reclamp);
  window.addEventListener("orientationchange", function () {
    reclamp();
    window.requestAnimationFrame(reclamp);
    setTimeout(reclamp, 250);
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) restore();
    else reclamp();
  });
  window.addEventListener("storage", function (e) {
    if ((e.key === KEY || e.key === null) && !gesture) restore();
  });

  restore();
  }
  if (document.getElementById("conciergeFab")) init();
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
})();
