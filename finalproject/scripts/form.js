
/* ==========================================
   STUDENT LEARNING HUB
   FORM ACTION JAVASCRIPT MODULE
========================================== */

const submissionDetails = document.querySelector("#submission-details");
const formMessage = document.querySelector("#form-message");


// 1. READ FORM INFORMATION FROM URL

const urlParameters = new URLSearchParams(window.location.search);


// 2. GET INDIVIDUAL FORM VALUES

const firstName = urlParameters.get("firstName") || "";
const lastName = urlParameters.get("lastName") || "";
const email = urlParameters.get("email") || "";
const subject = urlParameters.get("subject") || "";
const learningLevel = urlParameters.get("learningLevel") || "";
const message = urlParameters.get("message") || "";


// 3. CHECK WHETHER THE REQUIRED INFORMATION EXISTS

if (!firstName || !lastName || !email || !subject || !learningLevel) {

    submissionDetails.innerHTML = `
        <div class="submission-error">
            <h2>No Registration Information Found</h2>
            <p>
                Please complete the student registration form
                before visiting this page.
            </p>
        </div>
    `;

    formMessage.textContent = "";

} else {

    // 4. DISPLAY SUBMITTED INFORMATION

    const submittedInformation = [
        { label: "First Name", value: firstName },
        { label: "Last Name", value: lastName },
        { label: "Email Address", value: email },
        { label: "Preferred Subject", value: subject },
        { label: "Learning Level", value: learningLevel },
        { label: "Additional Message", value: message || "No message provided" }
    ];

    submissionDetails.innerHTML = submittedInformation.map((item) => `
        <div class="submission-item">
            <span class="submission-label">${item.label}</span>
            <span class="submission-value"></span>
        </div>
    `).join("");

    // Insert values using textContent for safe display
    const valueElements = submissionDetails.querySelectorAll(
        ".submission-value"
    );

    submittedInformation.forEach((item, index) => {
        valueElements[index].textContent = item.value;
    });

    formMessage.textContent =
        `Thank you, ${firstName}. Your registration information has been received.`;

}


// 5. UPDATE FOOTER YEAR

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
