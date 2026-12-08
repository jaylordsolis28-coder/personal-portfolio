
/* =========================================
   JAY LORD R. SOLIS
   PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- DARK / LIGHT MODE ---------- */

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const html = document.documentElement;

    function updateThemeIcon() {
        const currentTheme = html.getAttribute("data-theme");

        if (currentTheme === "light") {
            themeIcon.textContent = "dark_mode";
            themeToggle.setAttribute("aria-label", "Switch to dark mode");
        } else {
            themeIcon.textContent = "light_mode";
            themeToggle.setAttribute("aria-label", "Switch to light mode");
        }
    }

    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const currentTheme = html.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";

            html.setAttribute("data-theme", newTheme);

            try {
                localStorage.setItem("portfolio-theme", newTheme);
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }

            updateThemeIcon();
        });
    }

    /* ---------- MOBILE NAVIGATION ---------- */

    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {
            const isOpen = navbar.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            const icon = menuToggle.querySelector(".material-symbols-outlined");

            if (icon) {
                icon.textContent = isOpen ? "close" : "menu";
            }
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector(".material-symbols-outlined");

                if (icon) {
                    icon.textContent = "menu";
                }
            });
        });

        document.addEventListener("click", function (event) {
            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navbar.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector(".material-symbols-outlined");

                if (icon) {
                    icon.textContent = "menu";
                }
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 850) {
                navbar.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector(".material-symbols-outlined");

                if (icon) {
                    icon.textContent = "menu";
                }
            }
        });
    }

    /* ---------- FOOTER YEAR ---------- */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* ---------- WEB3FORMS CONTACT FORM ---------- */

    const contactForm = document.getElementById("contact-form");
    const submitButton = document.getElementById("submit-button");
    const submitText = document.getElementById("submit-text");
    const formStatus = document.getElementById("form-status");

    if (contactForm && submitButton && submitText && formStatus) {

        contactForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            submitButton.disabled = true;
            submitText.textContent = "Sending...";

            formStatus.textContent = "";
            formStatus.className = "form-status";

            try {
                const formData = new FormData(contactForm);

                const response = await fetch(
                    "https://api.web3forms.com/submit",
                    {
                        method: "POST",
                        body: formData
                    }
                );

                const result = await response.json();

                if (response.ok && result.success) {

                    formStatus.textContent =
                        "Your message was sent successfully!";

                    formStatus.classList.add("success");

                    contactForm.reset();

                } else {
                    throw new Error(
                        result.message || "Unable to send your message."
                    );
                }

            } catch (error) {

                formStatus.textContent =
                    "Something went wrong. Please try again later.";

                formStatus.classList.add("error");

                console.error("Contact form error:", error);

            } finally {

                submitButton.disabled = false;
                submitText.textContent = "Send Message";

            }
        });
    }

});
