/* ==================================
   THEME SWITCHER
================================== */

const themeToggle = document.getElementById("themeToggle");

const themeLabel = document.getElementById("themeLabel");

const html = document.documentElement;


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
    html.setAttribute("data-theme", savedTheme);
} else {
    html.setAttribute("data-theme", "light");
}


// Update button label

function updateThemeLabel() {

    const currentTheme = html.getAttribute("data-theme");

    if (currentTheme === "dark") {

        themeLabel.textContent = "Light mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeLabel.textContent = "Dark mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme = html.getAttribute("data-theme");

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    html.setAttribute("data-theme", newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeLabel();

});


// Initial theme label

updateThemeLabel();



/* ==================================
   MOBILE NAVIGATION
================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close navigation

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close navigation when clicking a link

const navigationItems = document.querySelectorAll(
    ".nav-links a"
);

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    });

});


// Close menu using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

        menuToggle.focus();

    }

});



/* ==================================
   SCROLL REVEAL ANIMATION
================================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Do not animate if the user prefers reduced motion

if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion.matches
) {

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    // Show everything immediately

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}