
/* =========================================
   MF — MIGUEL FRANCO
   FUNCIONALIDADES E OTIMIZAÇÃO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. ANO AUTOMÁTICO NO RODAPÉ
    // =====================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =====================================
    // 2. MENU MOBILE
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        const closeMenu = () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");
        };

        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMenu();
            } else {
                navLinks.classList.add("active");
                menuToggle.setAttribute("aria-expanded", "true");
                menuToggle.setAttribute("aria-label", "Fechar menu");
            }

        });

        // Fecha ao selecionar uma opção
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Fecha ao pressionar ESC
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

    }


    // =====================================
    // 3. ANIMAÇÕES DE ENTRADA
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Evita animações desnecessárias
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

        return;
    }

    // Observa somente elementos ainda não exibidos
    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                // Libera a observação após a animação
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

});
