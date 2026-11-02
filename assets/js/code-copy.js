/**
 * Adds a copy-to-clipboard button to every code block.
 *
 * The markup is generated at runtime so it never appears in the static HTML
 * for readers without JavaScript (and never gets picked up by the HTML
 * validator).
 */
(function () {
  "use strict";

  var COPY_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';

  var CHECK_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"></path></svg>';

  var liveRegion = document.createElement("p");
  liveRegion.className = "visually-hidden";
  liveRegion.setAttribute("aria-live", "polite");
  document.body.appendChild(liveRegion);

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    document.body.removeChild(area);
    return copied;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      // Some browsers expose the API but deny the write (permissions, policy),
      // so fall back to the legacy path before giving up.
      return navigator.clipboard.writeText(text).catch(function () {
        if (!legacyCopy(text)) {
          throw new Error("Copy failed");
        }
      });
    }

    return new Promise(function (resolve, reject) {
      if (legacyCopy(text)) {
        resolve();
      } else {
        reject(new Error("Copy failed"));
      }
    });
  }

  function addButton(pre) {
    var code = pre.querySelector("code");
    if (!code) {
      return;
    }

    // Rouge wraps code in <div class="highlight">; plain HTML blocks may not
    // be wrapped, so give them the same container for positioning.
    var container = pre.closest("div.highlight");
    if (!container) {
      container = document.createElement("div");
      container.className = "highlight";
      pre.parentNode.insertBefore(container, pre);
      container.appendChild(pre);
    }

    container.classList.add("has-copy-button");

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    button.innerHTML = COPY_ICON;
    button.title = "Copy code";
    button.setAttribute("aria-label", "Copy code to clipboard");
    container.appendChild(button);

    var resetTimer;

    function reset() {
      button.innerHTML = COPY_ICON;
      button.classList.remove("is-copied");
      button.title = "Copy code";
      button.setAttribute("aria-label", "Copy code to clipboard");
      liveRegion.textContent = "";
    }

    button.addEventListener("click", function () {
      copyText(code.textContent.replace(/\n$/, "")).then(
        function () {
          button.innerHTML = CHECK_ICON;
          button.classList.add("is-copied");
          button.title = "Copied";
          button.setAttribute("aria-label", "Copied to clipboard");
          liveRegion.textContent = "Code copied to clipboard";

          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(reset, 2000);
        },
        function () {
          button.title = "Could not copy";
          button.setAttribute("aria-label", "Could not copy code");

          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(reset, 2000);
        },
      );
    });
  }

  var blocks = document.querySelectorAll("main pre");
  Array.prototype.forEach.call(blocks, addButton);
})();
