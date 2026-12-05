(function () {
  "use strict";

  const SUPPORTED = ["en", "ru", "kk"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "portfolio-lang";

  const header = document.querySelector(".site-header");
  const MOBILE = window.matchMedia("(max-width: 1199px)"); // same breakpoint as in styles.css
  const navList = document.getElementById("nav-list");
  const navLinks = navList.querySelectorAll("a");
  const menuToggle = document.getElementById("menu-toggle");
  const menuIcon = menuToggle.querySelector(".menu-icon");
  const langButtons = document.querySelectorAll(".lang-btn");

  let currentLang = DEFAULT_LANG;

  /* ---------- Language ---------- */

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG; // storage can be blocked by the browser
    }
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* the page still works without saving */
    }
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang];
    return key in dict ? dict[key] : TRANSLATIONS[DEFAULT_LANG][key];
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

  navList.addEventListener("click", function (event) {
    if (event.target.closest("a") && isMenuOpen()) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !event.target.closest(".site-header")) setMenu(false);
  });

  // Close the open menu when the screen becomes wide (desktop layout)
  MOBILE.addEventListener("change", function (e) {
    if (!e.matches) setMenu(false);
  });

  /* ---------- Header shadow on scroll ---------- */

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active link + fade-in on scroll ---------- */

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const targets = Array.from(navLinks)
      .map(function (link) { return document.querySelector(link.getAttribute("href")); })
      .filter(Boolean);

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
    targets.forEach(function (el) { activeObserver.observe(el); });

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Init ---------- */

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLanguage(getSavedLanguage());
})();
