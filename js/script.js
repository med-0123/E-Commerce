// =========================
// Mobile menu
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    const menuIcon = menuToggle.querySelector("span");

    function closeMenu() {
        navLinks.classList.remove("show");
        menuIcon.textContent = "menu";
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuIcon.textContent = isOpen ? "close" : "menu";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });

}
