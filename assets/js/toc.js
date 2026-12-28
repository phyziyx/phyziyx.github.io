/**
 * Builds a table of contents for a post from its headings and highlights the
 * section currently being read.
 */
(function () {
  "use strict";

  var content = document.querySelector(".post-content");
  var toc = document.querySelector("[data-post-toc]");
  if (!content || !toc) {
    return;
  }

  var headings = Array.prototype.slice.call(
    content.querySelectorAll("h1, h2, h3"),
  );
  if (headings.length < 2) {
    return;
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  var usedIds = {};
  headings.forEach(function (heading) {
    if (heading.id) {
      usedIds[heading.id] = true;
    }
  });

  headings.forEach(function (heading, index) {
    if (heading.id) {
      return;
    }

    var base = slugify(heading.textContent) || "section-" + (index + 1);
    var id = base;
    var suffix = 2;
    while (usedIds[id]) {
      id = base + "-" + suffix;
      suffix += 1;
    }
    usedIds[id] = true;
    heading.id = id;
  });

  var title = document.createElement("p");
  title.className = "post-toc-title";
  title.textContent = "On this page";

  var list = document.createElement("ol");
  list.className = "post-toc-list";

  var links = [];
  headings.forEach(function (heading) {
    var level = heading.tagName.toLowerCase();
    var item = document.createElement("li");
    item.className = "toc-item toc-" + level;

    var link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent;
    item.appendChild(link);
    list.appendChild(item);
    links.push(link);
  });

  toc.appendChild(title);
  toc.appendChild(list);
  toc.hidden = false;

  function setActive(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var ticking = false;

  function updateActive() {
    ticking = false;
    var current = headings[0];
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top <= 120) {
        current = heading;
      }
    });
    setActive(current.id);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    },
    { passive: true },
  );

  updateActive();
})();
