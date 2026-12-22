/* ==========================================================================
   Due and Dough Website Interactive Behavior
   - Accessible mobile navigation toggle
   - Copy-to-clipboard support email helper
   - Dynamic copyright year
   ========================================================================== */

(function () {
  "use strict";

  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  if (navToggle && navMenu) {
    const closeMenu = function () {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // Copy support email helper on Contact page
  const copyButtons = document.querySelectorAll("[data-copy-email]");
  copyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const email = button.getAttribute("data-copy-email");
      const feedbackId = button.getAttribute("data-feedback-target");
      const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;

      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            if (feedbackEl) {
              feedbackEl.textContent = "Support email copied to clipboard.";
            }
          })
          .catch(function () {
            if (feedbackEl) {
              feedbackEl.textContent = "Please copy the email address above.";
            }
          });
      } else if (feedbackEl) {
        feedbackEl.textContent = "Please copy the email address above.";
      }
    });
  });

  // Set current year in footer
  const yearEl = document.querySelector("[data-current-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
