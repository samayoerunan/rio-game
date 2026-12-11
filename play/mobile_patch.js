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
    "html, body {",
    "  position: fixed;",
    "  inset: 0;",
    "  width: 100%;",
    "  height: 100%;",
    "  overflow: hidden;",
    "  touch-action: none;",
    "  -webkit-user-select: none;",
    "  user-select: none;",
    "}",
    "#app {",
    "  height: 100%;",
    "  max-height: 100%;",
    "}",
    "@media (pointer: coarse), (max-width: 820px) {",
    "  .chips { gap: 8px; padding: 6px 2px 10px; }",
    "  .chips button { padding: 10px 15px; font-size: 13.5px; min-height: 42px; }",
    "  #inp { font-size: 16px; min-height: 44px; -webkit-user-select: text; user-select: text; }",
    "  #send { min-height: 44px; padding: 0 20px; }",
    "}",
    "@media (pointer: fine) and (max-width: 440px), (pointer: fine) and (max-height: 460px) {",
    "  .chips, .row, #inp, #send, #logbtn, #setbtn {",
    "    display: none !important;",
    "  }",
    "  #app {",
    "    padding-bottom: 12px;",
    "  }",
    "}"
  ];
  styleEl.textContent = cssRules.join("\n");
  document.head.appendChild(styleEl);

  var origRgFit = window.rgFit;
  if (typeof origRgFit === "function") {
    window.rgFit = function(){
      if (window.RG && window.RG.run) {
        return;
      }
      origRgFit.apply(this, arguments);
      if (isMobileOrEmbed() && window.RG && window.RG.H) {
        window.RG.LY = window.RG.H - 135;
      }
    };
  }

  var origVcApply = window.vcApply;
  if (typeof origVcApply === "function") {
    window.vcApply = function(){
      if (isMobileOrEmbed()) {
        document.body.classList.remove("pcframe");
        var appEl = document.getElementById("app");
        if (appEl) {
          appEl.style.width = "100%";
          appEl.style.maxWidth = "100%";
          appEl.style.height = "100%";
          appEl.style.maxHeight = "100%";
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
    if (window.RG && window.RG.run) return;
    if (typeof window.vcApply === "function") window.vcApply();
  });
  window.vcApply();
})();
