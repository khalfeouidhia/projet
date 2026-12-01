document.addEventListener("DOMContentLoaded", () => {
    const burgerBtn = document.querySelector(".burger-btn");
    const navMenu = document.querySelector(".nav-menu");

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("is-open");
            burgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("is-open");
                burgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    const themeBtn = document.querySelector(".theme-btn");
    if (themeBtn) {
        if (localStorage.getItem("theme") === "light") {
            document.body.classList.add("light-mode");
            themeBtn.textContent = "🌙";
        }

        themeBtn.addEventListener("click", () => {
            const isLight = document.body.classList.toggle("light-mode");
            localStorage.setItem("theme", isLight ? "light" : "dark");
            themeBtn.textContent = isLight ? "🌙" : "☀️";
        });
    }

    const form = document.querySelector(".contact-form");
    const feedback = document.getElementById("form-feedback");

    if (form && feedback) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const nom = form.nom.value.trim();
            const email = form.email.value.trim();
            const message = form.message.value.trim();
            const errors = [];

            if (nom.length < 2) {
                errors.push("Le nom doit contenir au moins 2 caractères.");
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errors.push("Veuillez entrer une adresse email valide.");
            }
            if (message.length < 10) {
                errors.push("Le message doit contenir au moins 10 caractères.");
            }

            if (errors.length > 0) {
                feedback.className = "form-feedback form-error";
                feedback.textContent = errors.join(" ");
                return;
            }

            feedback.className = "form-feedback form-success";
            feedback.textContent = "Message envoyé avec succès !";
            form.reset();
        });
    }
});
