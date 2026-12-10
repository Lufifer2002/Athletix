
// =====================================
// ATHLETIX - MAIN JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                if (navLinks.classList.contains("active")) {
                    icon.classList.replace("fa-bars", "fa-xmark");
                } else {
                    icon.classList.replace("fa-xmark", "fa-bars");
                }
            }

        });

        // Close menu after clicking a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.replace("fa-xmark", "fa-bars");
                }
            });

        });

    }


    // =====================================
    // 2. DYNAMIC COPYRIGHT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 3. CLOSE MENU WHEN CLICKING OUTSIDE
    // =====================================

    document.addEventListener("click", function (event) {

        if (
            menuToggle &&
            navLinks &&
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.replace("fa-xmark", "fa-bars");
            }

        }

    });


    // =====================================
    // 4. CONSOLE MESSAGE
    // =====================================

    console.log("Athletix website loaded successfully!");

});
