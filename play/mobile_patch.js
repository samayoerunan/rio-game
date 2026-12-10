(function(){
  "use strict";

  function isMobileOrEmbed(){
    var hasTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
    var isEmbed = (window.self !== window.top);
    var isNarrow = (window.innerWidth < 820);
    return hasTouch || isEmbed || isNarrow;
  }

  var vp = document.querySelector('meta[name="viewport"]');
  if (vp) {
    vp.setAttribute("content", "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover");
  }

  var styleEl = document.createElement("style");
  var cssRules = [
    "html, body, #app, canvas, button, .chips button, .mini, .big {",
    "  touch-action: manipulation;",
    "  -webkit-touch-callout: none;",
    "  -webkit-user-select: none;",
    "  user-select: none;",
    "}",
    "#rg, #rgwrap, #rgcv, #pzwrap {",
    "  touch-action: none;",
    "}",
    "@media (pointer: coarse), (max-width: 820px) {",
    "  .chips { gap: 8px; padding: 6px 2px 10px; }",
    "  .chips button { padding: 10px 15px; font-size: 13.5px; min-height: 42px; }",
    "  #inp { font-size: 16px; min-height: 44px; -webkit-user-select: text; user-select: text; }",
    "  #send { min-height: 44px; padding: 0 20px; }",
    "}"
  ];
  styleEl.textContent = cssRules.join("\n");
  document.head.appendChild(styleEl);

  var rgWrap = document.getElementById("rgwrap");
  if (rgWrap) {
    ["touchstart", "touchmove", "touchend"].forEach(function(evName){
      rgWrap.addEventListener(evName, function(e){
        if (window.RG && window.RG.run) {
          e.preventDefault();
        }
      }, { passive: false });
    });
  }

  document.addEventListener("gesturestart", function(e){
    e.preventDefault();
  }, { passive: false });

  document.addEventListener("gesturechange", function(e){
    e.preventDefault();
  }, { passive: false });

  var origVcApply = window.vcApply;
  if (typeof origVcApply === "function") {
    window.vcApply = function(){
      if (isMobileOrEmbed()) {
        document.body.classList.remove("pcframe");
        var appEl = document.getElementById("app");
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
