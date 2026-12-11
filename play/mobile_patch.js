(function(){
  "use strict";

  function isMobileDevice(){
    return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  }

  function isMobileOrEmbed(){
    var isEmbed = (window.self !== window.top);
    var isNarrow = (window.innerWidth < 820);
    return isMobileDevice() || isEmbed || isNarrow;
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
    "@media (max-width: 820px) {",
    "  .chips { gap: 8px; padding: 6px 2px 10px; }",
    "  .chips button { padding: 10px 15px; font-size: 13.5px; min-height: 42px; }",
    "  #inp { font-size: 16px; min-height: 44px; -webkit-user-select: text; user-select: text; }",
    "  #send { min-height: 44px; padding: 0 20px; }",
    "}",
    "body.acc-mode .chips,",
    "body.acc-mode .inprow,",
    "body.acc-mode #inp,",
    "body.acc-mode #send,",
    "body.acc-mode .hud button {",
    "  display: none !important;",
    "}",
    "body.acc-mode #app {",
    "  padding-bottom: 10px !important;",
    "}",
    "body.acc-mode .stage {",
    "  flex: 1 1 auto !important;",
    "  min-height: 0 !important;",
    "}",
    "body.acc-short .msgbox {",
    "  position: absolute !important;",
    "  left: 10px !important;",
    "  right: 10px !important;",
    "  bottom: 10px !important;",
    "  background: rgba(255, 255, 255, 0.88) !important;",
    "  backdrop-filter: blur(4px);",
    "  z-index: 20;",
    "}"
  ];
  styleEl.textContent = cssRules.join("\n");
  document.head.appendChild(styleEl);

  function updateAccMode(){
    if (isMobileDevice()) {
      document.body.classList.remove("acc-mode", "acc-short");
      return;
    }
    if (window.innerWidth <= 540 || window.innerHeight <= 460) {
      document.body.classList.add("acc-mode");
    } else {
      document.body.classList.remove("acc-mode");
    }
    if (window.innerHeight <= 460) {
      document.body.classList.add("acc-short");
    } else {
      document.body.classList.remove("acc-short");
    }
  }

  var origRgFit = window.rgFit;
  if (typeof origRgFit === "function") {
    window.rgFit = function(){
      if (window.RG && window.RG.run) return;
      origRgFit.apply(this, arguments);
      if (isMobileOrEmbed() && window.RG && window.RG.H) {
        window.RG.LY = window.RG.H - 135;
      }
    };
  }

  var origVcApply = window.vcApply;
  if (typeof origVcApply === "function") {
    window.vcApply = function(){
      updateAccMode();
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
