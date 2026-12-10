
// ==========================================
// STUDENT LEARNING HUB
// MAIN JAVASCRIPT MODULE
// ==========================================

// 1. UPDATE THE CURRENT YEAR

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 2. STUDY TIPS DATA

const studyTips = [
    {
        title: "Create a Study Timetable",
        description: "Organize your study time and set realistic daily learning goals.",
        category: "Time Management"
    },
    {
        title: "Practise Regularly",
        description: "Spend time solving Mathematics problems and practising computer skills.",
        category: "Practice"
    },
    {
        title: "Take Short Breaks",
        description: "Short breaks can help you stay focused and improve concentration.",
        category: "Study Habits"
    }
];


// 3. GENERATE STUDY TIP CARDS USING ARRAY MAP

const featuredSection = document.querySelector(".featured-section");

if (featuredSection) {

    const tipsSection = document.createElement("section");

    tipsSection.className = "study-tips section-container";

    tipsSection.innerHTML = `
        <div class="section-heading">
            <p class="section-label">LEARNING GUIDANCE</p>
            <h2>Helpful Study Tips</h2>
            <p>Develop better learning habits with these simple tips.</p>
        </div>

        <div class="tips-grid">
            ${studyTips.map((tip, index) => `
                <article class="tip-card">
                    <span class="tip-category">${tip.category}</span>
                    <h3>${tip.title}</h3>
                    <p>${tip.description}</p>

                    <button
                        class="tip-button"
                        data-tip-index="${index}"
                        type="button">
                        Read Study Tip
                    </button>
                </article>
            `).join("")}
        </div>
    `;

    featuredSection.insertAdjacentElement("afterend", tipsSection);

}


// 4. CREATE AN ACCESSIBLE MODAL DIALOG

const modal = document.createElement("dialog");

modal.className = "study-modal";

modal.setAttribute("aria-labelledby", "modal-title");

modal.innerHTML = `
    <div class="modal-content">

        <button
            class="modal-close"
            type="button"
            aria-label="Close dialog">
            &times;
        </button>

        <p class="section-label">STUDENT LEARNING HUB</p>

        <h2 id="modal-title">Study Tip</h2>

        <h3 id="modal-category"></h3>

        <p id="modal-description"></p>

        <p id="modal-views" class="modal-views"></p>

        <button class="btn btn-primary modal-done" type="button">
            Done
        </button>

    </div>
`;

document.body.appendChild(modal);


// 5. LOCAL STORAGE AND MODAL FUNCTIONALITY

const tipButtons = document.querySelectorAll(".tip-button");

const closeButton = modal.querySelector(".modal-close");
const doneButton = modal.querySelector(".modal-done");

const modalTitle = modal.querySelector("#modal-title");
const modalCategory = modal.querySelector("#modal-category");
const modalDescription = modal.querySelector("#modal-description");
const modalViews = modal.querySelector("#modal-views");

function getStoredViews() {

    try {
        return Number(localStorage.getItem("studyTipViews")) || 0;
    } catch (error) {
        console.error("Unable to read Local Storage:", error);
        return 0;
    }

}


function saveStudyTip(index) {

    try {

        const views = getStoredViews() + 1;

        localStorage.setItem("studyTipViews", views);

        localStorage.setItem("lastStudyTip", index);

        return views;

    } catch (error) {

        console.error("Unable to save study tip:", error);

        return getStoredViews();

    }

}


// Open the selected study tip

tipButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const index = Number(button.dataset.tipIndex);

        const selectedTip = studyTips[index];

        if (!selectedTip) return;

        const views = saveStudyTip(index);

        modalTitle.textContent = selectedTip.title;

        modalCategory.textContent = selectedTip.category;

        modalDescription.textContent = selectedTip.description;

        modalViews.textContent =
            `You have viewed ${views} study tips in this browser.`;

        modal.showModal();

    });

});


// Close modal using the close button

function closeModal() {

    if (modal.open) {
        modal.close();
    }

}

closeButton.addEventListener("click", closeModal);

doneButton.addEventListener("click", closeModal);


// Close modal when clicking outside its content

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeModal();
    }

});


// 6. LOG WEBSITE INITIALIZATION

console.log("Student Learning Hub homepage loaded successfully.");
console.log(`Available study tips: ${studyTips.length}`);
