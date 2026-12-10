
// =====================================
// STUDENT LEARNING HUB
// RESPONSIVE NAVIGATION
// =====================================

const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");

// Check that the required elements exist
if (menuButton && navigation) {

    // Open and close the navigation menu
    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a navigation link
    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.textContent = "☰";

        });

    });

    // Close menu when Escape key is pressed
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.textContent = "☰";

        }

    });

}
