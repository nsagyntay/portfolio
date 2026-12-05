(function () {
  "use strict";

  const SUPPORTED = ["en", "ru", "kk"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "portfolio-lang";

  const header = document.querySelector(".site-header");
  const mainNav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const navList = document.getElementById("nav-list");
  const menuIcon = menuToggle.querySelector(".menu-icon");
  const langButtons = document.querySelectorAll(".lang-btn");

  let currentLang = DEFAULT_LANG;

  /* ---------- Language ---------- */

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG; // localStorage can be blocked
    }
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore: the page still works without saving */
    }
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS[DEFAULT_LANG][key];
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;

    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("metaDescription"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = t(el.dataset.i18n);
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const value = t(el.dataset.i18nAria);
      if (value !== undefined) el.setAttribute("aria-label", value);
    });

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    updateMenuLabel();
    updateNavLayout();
    saveLanguage(currentLang);
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.dataset.lang);
    });
  });

  /* ---------- Mobile menu ---------- */

  function isMenuOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
  }

  function updateMenuLabel() {
    const open = isMenuOpen();
    menuToggle.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
    menuIcon.textContent = open ? "✕" : "☰";
  }

  function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-open", open);
    updateMenuLabel();
  }

  menuToggle.addEventListener("click", function () {
    setMenu(!isMenuOpen());
  });

  // Close the menu after choosing a section
  navList.addEventListener("click", function (event) {
    if (event.target.closest("a") && header.classList.contains("is-collapsed")) setMenu(false);
  });

  // Close with Escape and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Close when clicking outside the header
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !event.target.closest(".site-header")) setMenu(false);
  });

  // Show the ☰ menu only when the links don't fit on one line.
  // Checked on resize and after every language change.
  function updateNavLayout() {
    const wasCollapsed = header.classList.contains("is-collapsed");
    header.classList.remove("is-collapsed");
    const collapse = window.innerWidth < 768 || navList.scrollWidth > mainNav.clientWidth;
    header.classList.toggle("is-collapsed", collapse);
    if (wasCollapsed && !collapse) setMenu(false);
  }

  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateNavLayout, 100);
  });

  /* ---------- Active link + reveal animation ---------- */

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = navList.querySelectorAll("a");

  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            const match = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", match);
            if (match) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) { activeObserver.observe(s); });

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Init ---------- */

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLanguage(getSavedLanguage());
})();
