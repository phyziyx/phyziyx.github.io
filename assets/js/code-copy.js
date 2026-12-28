/**
 * Enhances every code block with a language label and a copy button.
 *
 * The extra markup is generated at runtime so it never appears in the static
 * HTML for readers without JavaScript (and never gets picked up by the HTML
 * validator).
 */
(function () {
  "use strict";

  var COPY_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';

  var CHECK_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"></path></svg>';

  var LANGUAGE_LABELS = {
    bash: "Bash",
    c: "C",
    cpp: "C++",
    cs: "C#",
    csharp: "C#",
    css: "CSS",
    diff: "Diff",
    dockerfile: "Dockerfile",
    go: "Go",
    golang: "Go",
    graphql: "GraphQL",
    html: "HTML",
    http: "HTTP",
    ini: "INI",
    java: "Java",
    javascript: "JavaScript",
    js: "JavaScript",
    json: "JSON",
    jsx: "JSX",
    kotlin: "Kotlin",
    kt: "Kotlin",
    markdown: "Markdown",
    md: "Markdown",
    php: "PHP",
    plaintext: "Text",
    py: "Python",
    python: "Python",
    rb: "Ruby",
    ruby: "Ruby",
    rs: "Rust",
    rust: "Rust",
    scss: "SCSS",
    sh: "Shell",
    shell: "Shell",
    sql: "SQL",
    swift: "Swift",
    text: "Text",
    toml: "TOML",
    ts: "TypeScript",
    tsx: "TSX",
    typescript: "TypeScript",
    xml: "XML",
    yaml: "YAML",
    yml: "YAML",
    zsh: "Zsh",
  };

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

  function getLanguage(root, pre) {
    var combined = root.className + " " + pre.className;
    var code = pre.querySelector("code");
    if (code) {
      combined += " " + code.className;
    }

    var match = combined.match(/\blanguage-([a-z0-9+#-]+)\b/i);
    if (!match) {
      return "Code";
    }

    var raw = match[1].toLowerCase();
    return LANGUAGE_LABELS[raw] || raw;
  }

  function setButtonState(button, copied) {
    var label = copied ? "Copied" : "Copy";
    button.innerHTML =
      (copied ? CHECK_ICON : COPY_ICON) +
      '<span class="copy-label">' +
      label +
      "</span>";
    button.classList.toggle("is-copied", copied);
    button.title = copied ? "Copied" : "Copy code";
    button.setAttribute(
      "aria-label",
      copied ? "Copied to clipboard" : "Copy code to clipboard",
    );
  }

  function addButton(pre) {
    var code = pre.querySelector("code");
    if (!code) {
      return;
    }

    // Rouge wraps code in <div class="highlight">; plain HTML blocks may not
    // be wrapped, so give them the same container before wrapping the block.
    var container = pre.closest("div.highlight");
    if (!container) {
      container = document.createElement("div");
      container.className = "highlight";
      pre.parentNode.insertBefore(container, pre);
      container.appendChild(pre);
    }

    var outer = container.closest(".highlighter-rouge");
    var blockRoot = outer || container;

    var language = getLanguage(blockRoot, pre);

    var wrapper = document.createElement("div");
    wrapper.className = "code-block";
    blockRoot.parentNode.insertBefore(wrapper, blockRoot);
    wrapper.appendChild(blockRoot);

    var header = document.createElement("div");
    header.className = "code-block-header";

    var label = document.createElement("span");
    label.className = "code-lang";
    label.textContent = language;
    header.appendChild(label);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    setButtonState(button, false);
    header.appendChild(button);
    wrapper.insertBefore(header, blockRoot);

    var resetTimer;

    function reset() {
      setButtonState(button, false);
      liveRegion.textContent = "";
    }

    button.addEventListener("click", function () {
      copyText(code.textContent.replace(/\n$/, "")).then(
        function () {
          setButtonState(button, true);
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
