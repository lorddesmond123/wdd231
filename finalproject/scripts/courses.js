
// ==========================================
// STUDENT LEARNING HUB
// COURSES JAVASCRIPT MODULE
// ==========================================

const courseContainer = document.querySelector("#course-container");
const courseCount = document.querySelector("#course-count");
const courseSearch = document.querySelector("#course-search");
const subjectFilter = document.querySelector("#subject-filter");
const levelFilter = document.querySelector("#level-filter");
const resetButton = document.querySelector("#reset-filters");
const errorMessage = document.querySelector("#course-error");

// Course modal elements
const courseModal = document.querySelector("#course-modal");
const closeCourseModal = document.querySelector("#close-course-modal");
const courseModalDone = document.querySelector("#course-modal-done");

const modalCourseTitle = document.querySelector("#modal-course-title");
const modalCourseSubject = document.querySelector("#modal-course-subject");
const modalCourseLevel = document.querySelector("#modal-course-level");
const modalCourseDuration = document.querySelector("#modal-course-duration");
const modalCourseDescription = document.querySelector("#modal-course-description");

let allCourses = [];


// 1. FETCH COURSE DATA FROM JSON

async function getCourses() {

    try {

        const response = await fetch("./data/courses.json");

        if (!response.ok) {
            throw new Error(`Unable to load courses: ${response.status}`);
        }

        const courses = await response.json();

        if (!Array.isArray(courses) || courses.length === 0) {
            throw new Error("No course data was found.");
        }

        allCourses = courses;

        displayCourses(allCourses);

        console.log("Courses successfully loaded:", allCourses.length);

    } catch (error) {

        console.error("Course loading error:", error);

        courseContainer.innerHTML = "";

        courseCount.textContent = "Courses unavailable";

        errorMessage.hidden = false;

        errorMessage.textContent =
            "Sorry, we could not load the courses. Please check your connection and try again.";

    }

}


// 2. DISPLAY DYNAMIC COURSE CARDS

function displayCourses(courses) {

    errorMessage.hidden = true;

    if (courses.length === 0) {

        courseContainer.innerHTML = `
            <div class="no-courses">
                <h3>No Courses Found</h3>
                <p>Try changing your search or filter selections.</p>
            </div>
        `;

        courseCount.textContent = "Showing 0 courses";

        return;

    }

    courseContainer.innerHTML = courses.map((course) => `
        <article class="course-card">

            <div class="course-card-top">
                <span class="course-subject">${course.subject}</span>
                <span class="course-level">${course.level}</span>
            </div>

            <div class="course-card-content">

                <h3>${course.title}</h3>

                <p>${course.description}</p>

                <div class="course-details">
                    <span>⏱ ${course.duration}</span>
                    <span>Course ID: ${course.id}</span>
                </div>

                <button
                    class="btn btn-primary course-details-button"
                    type="button"
                    data-course-id="${course.id}">
                    View Course Details
                </button>

            </div>

        </article>
    `).join("");

    courseCount.textContent =
        `Showing ${courses.length} of ${allCourses.length} courses`;

}


// 3. SEARCH AND FILTER COURSES

function filterCourses() {

    const searchTerm = courseSearch.value.trim().toLowerCase();

    const selectedSubject = subjectFilter.value;

    const selectedLevel = levelFilter.value;

    const filteredCourses = allCourses.filter((course) => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm) ||
            course.description.toLowerCase().includes(searchTerm);

        const matchesSubject =
            selectedSubject === "all" ||
            course.subject === selectedSubject;

        const matchesLevel =
            selectedLevel === "all" ||
            course.level === selectedLevel;

        return matchesSearch && matchesSubject && matchesLevel;

    });

    displayCourses(filteredCourses);

}


// 4. OPEN COURSE DETAILS MODAL

function openCourseDetails(courseId) {

    const selectedCourse = allCourses.find(
        (course) => course.id === Number(courseId)
    );

    if (!selectedCourse) return;

    modalCourseTitle.textContent = selectedCourse.title;

    modalCourseSubject.textContent =
        `Subject: ${selectedCourse.subject}`;

    modalCourseLevel.textContent =
        `Difficulty: ${selectedCourse.level}`;

    modalCourseDuration.textContent =
        `Duration: ${selectedCourse.duration}`;

    modalCourseDescription.textContent =
        selectedCourse.description;

    courseModal.showModal();

}


// 5. HANDLE COURSE BUTTON CLICKS

courseContainer.addEventListener("click", (event) => {

    const detailsButton = event.target.closest(
        ".course-details-button"
    );

    if (detailsButton) {

        openCourseDetails(detailsButton.dataset.courseId);

    }

});


// 6. CLOSE COURSE MODAL

function closeModal() {

    if (courseModal.open) {
        courseModal.close();
    }

}

closeCourseModal.addEventListener("click", closeModal);

courseModalDone.addEventListener("click", closeModal);


// Close modal when clicking outside its content

courseModal.addEventListener("click", (event) => {

    if (event.target === courseModal) {
        closeModal();
    }

});


// 7. CONNECT SEARCH AND FILTER CONTROLS

courseSearch.addEventListener("input", filterCourses);

subjectFilter.addEventListener("change", filterCourses);

levelFilter.addEventListener("change", filterCourses);


// 8. RESET ALL FILTERS

resetButton.addEventListener("click", () => {

    courseSearch.value = "";

    subjectFilter.value = "all";

    levelFilter.value = "all";

    displayCourses(allCourses);

});


// 9. UPDATE FOOTER YEAR

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 10. START THE APPLICATION

getCourses();
