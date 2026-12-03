
 // CURRENT YEAR

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();


// LAST MODIFIED DATE

const lastModified = new Date(document.lastModified);

const formattedDate =
    String(lastModified.getMonth() + 1).padStart(2, "0") + "/" +
    String(lastModified.getDate()).padStart(2, "0") + "/" +
    lastModified.getFullYear() + " " +
    String(lastModified.getHours()).padStart(2, "0") + ":" +
    String(lastModified.getMinutes()).padStart(2, "0") + ":" +
    String(lastModified.getSeconds()).padStart(2, "0");

document.querySelector("#lastModified").textContent = formattedDate;


// RESPONSIVE NAVIGATION

const menuButton = document.querySelector("#menu-button");
const primaryNav = document.querySelector("#primary-nav");

menuButton.addEventListener("click", function () {

    primaryNav.classList.toggle("open");

    const isOpen = primaryNav.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";

});


// LAST VISIT MESSAGE

const visitMessage = document.querySelector("#visit-message");

const currentVisit = Date.now();

const lastVisit = localStorage.getItem("lastVisit");

if (lastVisit === null || isNaN(Number(lastVisit))) {

    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";

} else {

    const difference = currentVisit - Number(lastVisit);

    const daysPassed = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    if (daysPassed < 1) {

        visitMessage.textContent =
            "Welcome back! Your last visit was less than a day ago.";

    } else if (daysPassed === 1) {

        visitMessage.textContent =
            "Welcome back! Your last visit was 1 day ago.";

    } else {

        visitMessage.textContent =
            `Welcome back! Your last visit was ${daysPassed} days ago.`;

    }

}


// SAVE THE CURRENT VISIT

localStorage.setItem("lastVisit", currentVisit);


// LOAD DISCOVER CARDS FROM JSON

const discoverGrid = document.querySelector("#discover-grid");

async function loadDiscoverCards() {

    try {

        const response = await fetch("data/discover.json");

        if (!response.ok) {
            throw new Error("Unable to load discover data.");
        }

        const places = await response.json();

        places.forEach(function (place) {

            const card = document.createElement("section");

            card.classList.add("discover-card");

            const image = document.createElement("img");
            image.src = place.image;
            image.alt = place.name;
            image.loading = "lazy";

            const content = document.createElement("div");
            content.classList.add("card-content");

            const heading = document.createElement("h2");
            heading.textContent = place.name;

            const address = document.createElement("p");
            address.classList.add("address");
            address.textContent = place.address;

            const description = document.createElement("p");
            description.classList.add("description");
            description.textContent = place.description;

            const button = document.createElement("a");
            button.classList.add("learn-more");

            // DESCRIPTIVE LINK TEXT
            button.textContent = "View " + place.name + " on Google Maps";

            button.href =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(place.name + ", " + place.address);

            button.target = "_blank";
            button.rel = "noopener noreferrer";

            content.appendChild(heading);
            content.appendChild(address);
            content.appendChild(description);
            content.appendChild(button);

            card.appendChild(image);
            card.appendChild(content);

            discoverGrid.appendChild(card);

        });

    } catch (error) {

        discoverGrid.textContent =
            "Sorry, the discover information could not be loaded.";

        console.error(error);

    }

}

loadDiscoverCards();
