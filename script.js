
/* =========================================
   MF — CREATIVE STUDIO
   FUNCIONALIDADES DO SITE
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

        menuToggle.addEventListener("click", () => {

            const expanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute(
                "aria-expanded",
                String(!expanded)
            );

            navLinks.classList.toggle("active");

        });

        // Fecha o menu ao clicar em um link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // =====================================
    // 3. ANIMAÇÕES DE ENTRADA
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    // Verifica se o navegador suporta IntersectionObserver
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        // Para de observar depois que o elemento aparece
                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        // Observa todos os elementos com a classe reveal
        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        // Alternativa para navegadores antigos
        revealElements.forEach(element => {

            element.classList.add("active");

        });

    }

});
