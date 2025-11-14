/* js/script.js – Menu + Tema + Alto Contraste + Acessibilidade */
(function () {
  "use strict";

  const qs = (id) => document.getElementById(id);

  /* =======================================================
     ACESSIBILIDADE – FOCUS, ARIA, TECLADO, CONTRASTE
  ======================================================= */

  // Fecha menu com tecla ESC
  function enableEscToCloseMenu(btn, nav) {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  /* =======================================================
     MENU MOBILE ACESSÍVEL (ARIA + TECLADO)
  ======================================================= */
  function initMenu() {
    const menuBtn = qs("menuToggle");
    const siteNav = qs("siteNav");
    if (!menuBtn || !siteNav) return;

    // Evita duplicação em SPA
    menuBtn.replaceWith(menuBtn.cloneNode(true));
    siteNav.replaceWith(siteNav.cloneNode(true));

    const btn = qs("menuToggle");
    const nav = qs("siteNav");

    btn.setAttribute("aria-controls", "siteNav");
    btn.setAttribute("aria-expanded", "false");

    function openNav() {
      nav.classList.add("open");
      btn.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }

    function closeNav() {
      nav.classList.remove("open");
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    function toggleNav() {
      nav.classList.contains("open") ? closeNav() : openNav();
    }

    // Clique no botão
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleNav();
    });

    // Fecha ao clicar em link
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeNav();
    });

    // Clique fora → fecha
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !btn.contains(e.target)) closeNav();
    });

    // FECHAMENTO VIA ESC
    enableEscToCloseMenu(btn, nav);

    // Redimensionou → fecha menu
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeNav();
    });
  }

  /* =======================================================
     TEMA ACESSÍVEL (dark / light / contraste alto)
     – ARIA-PRESSED
     – Persistência localStorage
  ======================================================= */
  function initTheme() {
    const themeBtn = qs("toggleTheme");
    const contrastBtn = qs("contrastBtn"); // Caso exista
    const html = document.documentElement;

    if (!themeBtn) return;

    // Recupera tema salvo
    const saved = localStorage.getItem("theme");
    const startTheme = saved || "dark";

    html.dataset.theme = startTheme;
    themeBtn.setAttribute("aria-pressed", startTheme === "dark");
    themeBtn.textContent = startTheme === "dark" ? "☀️" : "🌙";

    // Alternar Dark / Light
    themeBtn.onclick = () => {
      const current = html.dataset.theme;

      // Se estiver em contraste, sair do contraste antes
      if (current === "contrast") {
        html.dataset.theme = "dark";
        themeBtn.textContent = "☀️";
        themeBtn.setAttribute("aria-pressed", true);
        localStorage.setItem("theme", "dark");
        return;
      }

      const next = current === "light" ? "dark" : "light";

      html.dataset.theme = next;
      themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
      themeBtn.setAttribute("aria-pressed", next === "dark");
      localStorage.setItem("theme", next);
    };

    /* ===== Contraste Alto ===== */
    if (contrastBtn) {
      contrastBtn.setAttribute("aria-pressed", false);

      contrastBtn.onclick = () => {
        const isContrast = html.dataset.theme === "contrast";

        if (isContrast) {
          // Volta ao tema salvo anteriormente
          const fallback = localStorage.getItem("theme") || "dark";
          html.dataset.theme = fallback;
          contrastBtn.setAttribute("aria-pressed", false);
          return;
        }

        html.dataset.theme = "contrast";
        contrastBtn.setAttribute("aria-pressed", true);
      };
    }
  }

  /* =======================================================
     DISPARAR INICIALIZAÇÃO
  ======================================================= */

  // Primeira inicialização
  document.addEventListener("DOMContentLoaded", () => {
    initMenu();
    initTheme();
  });

  // Para SPA (ideal caso você use navegação dinâmica)
  document.addEventListener("spa-navigate", () => {
    setTimeout(() => {
      initMenu();
      initTheme();
    }, 20);
  });

})();
