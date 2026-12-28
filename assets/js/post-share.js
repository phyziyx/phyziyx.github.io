/**
 * Wires up the post footer share controls: copy link with clipboard fallback
 * and the native Web Share API when the browser supports it.
 */
(function () {
  "use strict";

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

  var copyButton = document.querySelector("[data-copy-link]");
  if (copyButton) {
    var copyLabel = copyButton.querySelector(".share-label");
    var resetTimer;

    var resetLabel = function () {
      copyLabel.textContent = "Copy link";
      copyButton.classList.remove("is-copied");
    };

    copyButton.addEventListener("click", function () {
      var url = copyButton.getAttribute("data-url") || window.location.href;

      copyText(url).then(
        function () {
          copyLabel.textContent = "Copied!";
          copyButton.classList.add("is-copied");
          liveRegion.textContent = "Link copied to clipboard";

          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(resetLabel, 2000);
        },
        function () {
          copyLabel.textContent = "Copy failed";
          liveRegion.textContent = "Could not copy link";

          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(resetLabel, 2000);
        },
      );
    });
  }

  var shareButton = document.querySelector("[data-native-share]");
  if (shareButton && typeof navigator.share === "function") {
    shareButton.hidden = false;

    shareButton.addEventListener("click", function () {
      var url = shareButton.getAttribute("data-url") || window.location.href;
      var title =
        shareButton.getAttribute("data-title") || document.title;

      navigator
        .share({
          title: title,
          url: url,
        })
        .catch(function (error) {
          if (error && error.name === "AbortError") {
            return;
          }

          copyText(url).then(
            function () {
              liveRegion.textContent = "Link copied to clipboard";
            },
            function () {
              liveRegion.textContent = "Could not share link";
            },
          );
        });
    });
  }
})();
