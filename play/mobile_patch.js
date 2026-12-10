(function(){
  "use strict";

  function isMobileOrEmbed(){
    var hasTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
    var isEmbed = (window.self !== window.top);
    var isNarrow = (window.innerWidth < 820);
    return hasTouch || isEmbed || isNarrow;
  }

  var styleEl = document.createElement("style");
  var cssRules = [
    "html, body, .app, canvas, button, .chip, .btn {",
    "  touch-action: manipulation;",
    "  -webkit-touch-callout: none;",
    "  -webkit-user-select: none;",
    "  user-select: none;",
    "}",
    "#rgcv, #rg, #pzcv {",
    "  touch-action: none;",
    "}",
    "@media (pointer: coarse), (max-width: 820px) {",
    "  .app { padding-bottom: max(12px, env(safe-area-inset-bottom)); }",
    "  .chips { gap: 8px; padding: 6px 2px 10px; }",
    "  .chip { padding: 11px 16px; font-size: 13.5px; min-height: 42px; }",
    "  .row input { font-size: 16px; padding: 12px 14px; min-height: 44px; -webkit-user-select: text; user-select: text; }",
    "  .btn { padding: 11px 16px; font-size: 13.5px; min-height: 44px; }",
    "  .btn.icon { width: 42px; height: 42px; font-size: 16px; }",
    "}"
  ];
  styleEl.textContent = cssRules.join("\n");
  document.head.appendChild(styleEl);

  var rgOverlay = document.getElementById("rg");
  if (rgOverlay) {
    rgOverlay.addEventListener("touchend", function(e){
      if (e.target && e.target.id === "rgcv") {
        e.preventDefault();
      }
    }, { passive: false });
  }

  var lastTouchEnd = 0;
  document.addEventListener("touchend", function(e){
    var now = Date.now();
    if (now - lastTouchEnd <= 350) {
      if (e.target && e.target.tagName !== "INPUT") {
        e.preventDefault();
      }
    }
    lastTouchEnd = now;
  }, { passive: false });

  document.addEventListener("gesturestart", function(e){
    e.preventDefault();
  }, { passive: false });

  var origVcApply = window.vcApply;
  if (typeof origVcApply === "function") {
    window.vcApply = function(){
      if (isMobileOrEmbed()) {
        document.body.classList.remove("pcframe");
        var appEl = document.querySelector(".app");
        if (appEl) {
          appEl.style.width = "100%";
          appEl.style.maxWidth = "100%";
          appEl.style.height = "100dvh";
          appEl.style.maxHeight = "100dvh";
          appEl.style.borderRadius = "0";
          appEl.style.border = "none";
          appEl.style.boxShadow = "none";
        }
        return;
      }
      origVcApply.apply(this, arguments);
    };
  }

  window.addEventListener("resize", function(){
    if (typeof window.vcApply === "function") window.vcApply();
  });
  window.vcApply();
})();
