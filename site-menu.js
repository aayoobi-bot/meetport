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
