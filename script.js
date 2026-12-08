
/* =========================================
   JAY LORD R. SOLIS
   PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       DARK / LIGHT MODE
    ===================================== */

    const html = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");

    function applyTheme(theme) {

        html.setAttribute("data-theme", theme);

        if (theme === "light") {

            if (themeIcon) {
                themeIcon.textContent = "dark_mode";
            }

            if (themeToggle) {
                themeToggle.setAttribute("aria-label", "Switch to dark mode");
                themeToggle.setAttribute("title", "Switch to dark mode");
            }

        } else {

            if (themeIcon) {
                themeIcon.textContent = "light_mode";
            }

            if (themeToggle) {
                themeToggle.setAttribute("aria-label", "Switch to light mode");
                themeToggle.setAttribute("title", "Switch to light mode");
            }

        }

        localStorage.setItem("portfolio-theme", theme);
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

    applyTheme(savedTheme);

    // Toggle theme
    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme = html.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

        });

    }


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobilePanel = document.getElementById("mobile-nav-panel");
    const menuIcon = document.getElementById("mobile-menu-icon");

    function closeMobileMenu() {

        if (!mobilePanel || !menuToggle) {
            return;
        }

        mobilePanel.classList.add("hidden");

        menuToggle.setAttribute("aria-expanded", "false");

        if (menuIcon) {
            menuIcon.textContent = "menu";
        }
    }

    function openMobileMenu() {

        if (!mobilePanel || !menuToggle) {
            return;
        }

        mobilePanel.classList.remove("hidden");

        menuToggle.setAttribute("aria-expanded", "true");

        if (menuIcon) {
            menuIcon.textContent = "close";
        }
    }

    if (menuToggle && mobilePanel) {

        menuToggle.addEventListener("click", function () {

            const isClosed = mobilePanel.classList.contains("hidden");

            if (isClosed) {
                openMobileMenu();
            } else {
                closeMobileMenu();
            }

        });

        // Close menu after clicking a navigation link
        const mobileLinks = mobilePanel.querySelectorAll("a");

        mobileLinks.forEach(function (link) {

            link.addEventListener("click", function () {
                closeMobileMenu();
            });

        });

    }


    /* =====================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ===================================== */

    document.addEventListener("click", function (event) {

        if (!menuToggle || !mobilePanel) {
            return;
        }

        const clickedInsideMenu = mobilePanel.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMobileMenu();
        }

    });


    /* =====================================
       CLOSE MENU ON DESKTOP RESIZE
    ===================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth >= 768) {
            closeMobileMenu();
        }

    });


    /* =====================================
       AUTOMATIC FOOTER YEAR
    ===================================== */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
