
/* RuskinBK Courses Page
   Free educational resources for Classes 6–12.
*/

(() => {
    "use strict";

    const schoolClasses = [
        {
            grade: 6,
            description: "Build strong foundations across core subjects.",
            subjects: [
                "English", "Nepali", "Mathematics",
                "Science and Technology", "Social Studies",
                "Health and Physical Education", "Computer Science"
            ]
        },
        {
            grade: 7,
            description: "Develop understanding, skills and confidence.",
            subjects: [
                "English", "Nepali", "Mathematics",
                "Science and Technology", "Social Studies",
                "Health and Physical Education", "Computer Science"
            ]
        },
        {
            grade: 8,
            description: "Strengthen concepts and prepare for the next level.",
            subjects: [
                "English", "Nepali", "Mathematics",
                "Science and Technology", "Social Studies",
                "Health and Physical Education", "Computer Science"
            ]
        },
        {
            grade: 9,
            description: "Explore concepts in greater depth and practise regularly.",
            subjects: [
                "English", "Nepali", "Mathematics",
                "Science and Technology", "Social Studies",
                "Optional Mathematics", "Computer Science",
                "Health and Physical Education"
            ]
        },
        {
            grade: 10,
            description: "Revise key topics and prepare for SEE examinations.",
            subjects: [
                "English", "Nepali", "Mathematics",
                "Science and Technology", "Social Studies",
                "Optional Mathematics", "Computer Science",
                "Health and Physical Education"
            ]
        }
    ];

    const seniorClasses = [
        {
            grade: 11,
            description: "Explore subject resources based on your chosen stream.",
            subjects: [
                "Science", "Management", "Humanities",
                "Education", "Law"
            ]
        },
        {
            grade: 12,
            description: "Review advanced topics and prepare for final examinations.",
            subjects: [
                "Science", "Management", "Humanities",
                "Education", "Law"
            ]
        }
    ];

    // Add actual resource URLs here when you publish learning materials.
    const resources = {};

    const icons = {
        6: "fa-seedling",
        7: "fa-compass",
        8: "fa-book-open",
        9: "fa-flask",
        10: "fa-graduation-cap",
        11: "fa-atom",
        12: "fa-award"
    };

    const subjectIcons = {
        "English": "fa-language",
        "Nepali": "fa-book",
        "Mathematics": "fa-calculator",
        "Science and Technology": "fa-flask",
        "Social Studies": "fa-earth-asia",
        "Optional Mathematics": "fa-square-root-variable",
        "Computer Science": "fa-laptop-code",
        "Health and Physical Education": "fa-heart-pulse",
        "Science": "fa-atom",
        "Management": "fa-chart-line",
        "Humanities": "fa-landmark",
        "Education": "fa-chalkboard-user",
        "Law": "fa-scale-balanced"
    };

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char]));
    }

    function renderClassCards(items, targetId, prefix) {
        const target = document.getElementById(targetId);

        if (!target) return;

        target.innerHTML = items.map(item => {
            const id = `${prefix}-${item.grade}`;

            return `
                <article class="course-class-card" id="class-${item.grade}">

                    <div class="course-card-top">
                        <span>GRADE / ${String(item.grade).padStart(2, "0")}</span>
                        <i class="fas ${icons[item.grade] || "fa-book"}"
                           aria-hidden="true"></i>
                    </div>

                    <h4>Class ${item.grade}</h4>

                    <p>${escapeHTML(item.description)}</p>

                    <div class="course-subject-count">
                        ${item.subjects.length} learning areas
                    </div>

                    <button
                        class="course-card-link"
                        type="button"
                        aria-expanded="false"
                        aria-controls="${id}"
                        data-panel="${id}">
                        Explore subjects
                        <i class="fas fa-arrow-right" aria-hidden="true"></i>
                    </button>

                    <div class="course-subject-panel"
                         id="${id}"
                         role="region"
                         aria-label="Class ${item.grade} subjects">

                        <h5>Subjects for Class ${item.grade}</h5>

                        <div class="course-subject-list">
                        ${item.subjects.map(subject => `
                            <span class="course-subject-chip">
                                <i class="fas ${
                                    subjectIcons[subject] || "fa-book"
                                }" aria-hidden="true"></i>
                                ${escapeHTML(subject)}
                            </span>
                        `).join("")}
                        </div>

                        <p class="course-resource-note">
                            ${
                                resources[`class-${item.grade}`]
                                ? "Available learning materials are listed for this class."
                                : "Notes, chapter summaries, exercises and other resources are being prepared. Please check back as the collection grows."
                            }
                        </p>

                    </div>
                </article>
            `;
        }).join("");
    }

    // Display Classes 6–10.
    renderClassCards(
        schoolClasses,
        "school-class-grid",
        "school-subjects"
    );

    // Display Classes 11–12.
    renderClassCards(
        seniorClasses,
        "senior-class-grid",
        "senior-subjects"
    );

    // Handle subject expansion.
    document.addEventListener("click", event => {

        const button = event.target.closest(".course-card-link");

        if (!button) return;

        const panelId = button.getAttribute("data-panel");
        const panel = document.getElementById(panelId);

        const isOpening =
            button.getAttribute("aria-expanded") !== "true";

        // Close other expanded panels.
        document.querySelectorAll(
            ".course-card-link[aria-expanded='true']"
        ).forEach(openButton => {

            if (openButton !== button) {

                openButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const otherPanel = document.getElementById(
                    openButton.getAttribute("data-panel")
                );

                if (otherPanel) {
                    otherPanel.classList.remove("is-open");
                }
            }
        });

        button.setAttribute(
            "aria-expanded",
            String(isOpening)
        );

        if (panel) {
            panel.classList.toggle("is-open", isOpening);
        }
    });

    // Automatically update copyright year.
    const year = document.getElementById("courses-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

})();
