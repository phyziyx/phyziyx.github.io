/**
 * Enables category filtering on the Good Finds page. Without JavaScript the
 * filter bar stays hidden and every section is shown.
 */
(function () {
  "use strict";

  var page = document.querySelector("[data-finds]");
  if (!page) {
    return;
  }

  var filterBar = page.querySelector("[data-finds-filter]");
  var buttons = page.querySelectorAll("[data-filter]");
  var sections = page.querySelectorAll("[data-finds-section]");
  if (!filterBar || !buttons.length || !sections.length) {
    return;
  }

  var status = document.createElement("p");
  status.className = "visually-hidden";
  status.setAttribute("aria-live", "polite");
  page.appendChild(status);

  function applyFilter(filter) {
    var visible = 0;

    Array.prototype.forEach.call(sections, function (section) {
      var show =
        filter === "all" ||
        section.getAttribute("data-finds-section") === filter;
      section.hidden = !show;
      if (show) {
        visible += 1;
      }
    });

    Array.prototype.forEach.call(buttons, function (button) {
      var active = button.getAttribute("data-filter") === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    status.textContent =
      visible === 1
        ? "Showing 1 category"
        : "Showing " + visible + " categories";
  }

  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"));
    });
  });

  filterBar.classList.add("is-ready");
})();
