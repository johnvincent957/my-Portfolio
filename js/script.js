
// Welcome message when the website loads
window.addEventListener("load", function() {
    console.log("Welcome to my Personal Portfolio!");
});

// Display a message when the Explore More button is clicked
document.querySelector(".btn").addEventListener("click", function() {
    console.log("Thank you for visiting my portfolio!");
});

/* =========================================
MOBILE NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("show");

            const isOpen = navLinks.classList.contains("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

    }


    /* =====================================
PORTFOLIO PROJECT FILTERS
    ===================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter = button.getAttribute("data-filter");

            // Update active filter button
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Show or hide project cards
            projectCards.forEach(function (card) {

                const category = card.getAttribute("data-category");

                if (selectedFilter === "all" || category === selectedFilter) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });

});
