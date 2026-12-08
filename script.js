/*
 * Nova landing page — JavaScript
 * Mobil menyu, aloqa formasi va footer yilini boshqaradi.
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector("#nav-links");
    const navItems = document.querySelectorAll("#nav-links a");
    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");
    const currentYear = document.querySelector("#current-year");

    // Footerda joriy yilni ko'rsatish.
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Mobil navigatsiya menyusini ochish va yopish.
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
            navLinks.classList.toggle("is-open", !isExpanded);
        });

        // Menyudagi havola bosilganda menyuni yopish.
        navItems.forEach((item) => {
            item.addEventListener("click", () => {
                navLinks.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Menyudan tashqariga bosilganda ham menyu yopiladi.
        document.addEventListener("click", (event) => {
            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                navLinks.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Forma ma'lumotlarini foydalanuvchining pochta dasturiga tayyorlash.
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const formData = new FormData(contactForm);
            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const message = String(formData.get("message") || "").trim();

            const subject = encodeURIComponent(`Sayt orqali xabar: ${name}`);
            const body = encodeURIComponent(
                `Ism: ${name}\nEmail: ${email}\n\nXabar:\n${message}`
            );

            if (formStatus) {
                formStatus.textContent = "Pochta dasturi ochilmoqda...";
            }

            // Bu manzilni o'zingizning haqiqiy emailingizga almashtiring.
            window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
        });
    }
});
