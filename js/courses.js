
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

    // Map published subjects to their resource pages.
    const resources = {
        "class-6": {
            "Mathematics": "resource.html?class=6&subject=mathematics"
        },
        "class-9": {
            "Computer Science": "resource.html?class=9&subject=computer"
        }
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

    function renderSubjectChip(grade, subject) {
        const subjectUrl = resources[`class-${grade}`]?.[subject];

        if (subjectUrl) {
            return `
                <a class="course-subject-chip is-available"
                   href="${escapeHTML(subjectUrl)}">
                    <i class="fas ${
                        subjectIcons[subject] || "fa-book"
                    }" aria-hidden="true"></i>
                    ${escapeHTML(subject)}
                </a>
            `;
        }

        return `
            <span class="course-subject-chip">
                <i class="fas ${
                    subjectIcons[subject] || "fa-book"
                }" aria-hidden="true"></i>
                ${escapeHTML(subject)}
            </span>
        `;
    }

    function renderGradeSelector(items, selectorId, contentId) {
        const selector = document.getElementById(selectorId);
        const content = document.getElementById(contentId);

        if (!selector || !content || !items.length) return;

        const titleId = `${selectorId.replace("-grade-selector", "")}-selected-class-title`;
        content.setAttribute("aria-labelledby", titleId);
        selector.innerHTML = items.map(item => `
            <button
                class="grade-selector-option"
                type="button"
                aria-label="Class ${item.grade}"
                aria-pressed="false"
                data-grade="${item.grade}">
                ${String(item.grade).padStart(2, "0")}
            </button>
        `).join("");

        function selectClass(grade) {
            const selectedClass = items.find(item => item.grade === grade);
            if (!selectedClass) return;

            selector.querySelectorAll(".grade-selector-option").forEach(button => {
                button.setAttribute(
                    "aria-pressed",
                    String(Number(button.dataset.grade) === grade)
                );
            });

            const availableSubjects = selectedClass.subjects.filter(subject =>
                Boolean(resources[`class-${selectedClass.grade}`]?.[subject])
            );
            const resourceNote = availableSubjects.length
                ? `Available learning materials: ${availableSubjects.join(", ")}.`
                : "Notes, chapter summaries, exercises and other resources are being prepared. Please check back as the collection grows.";

            content.innerHTML = `
                <div class="grade-subject-heading">
                    <div>
                        <p class="grade-subject-eyebrow">SELECTED CLASS</p>
                        <h4 id="${titleId}">Class ${selectedClass.grade}</h4>
                    </div>
                    <span class="grade-subject-count">${selectedClass.subjects.length} subjects</span>
                </div>
                <p class="grade-subject-description">${escapeHTML(selectedClass.description)}</p>
                <div class="course-subject-list">
                    ${selectedClass.subjects
                        .map(subject => renderSubjectChip(selectedClass.grade, subject))
                        .join("")}
                </div>
                <p class="course-resource-note">${escapeHTML(resourceNote)}</p>
            `;
        }

        selector.addEventListener("click", event => {
            const button = event.target.closest(".grade-selector-option");
            if (!button || !selector.contains(button)) return;
            selectClass(Number(button.dataset.grade));
        });

        selectClass(items[0].grade);
    }

    renderGradeSelector(
        schoolClasses,
        "school-grade-selector",
        "school-subject-content"
    );

    renderGradeSelector(
        seniorClasses,
        "senior-grade-selector",
        "senior-subject-content"
    );

    // Automatically update copyright year.
    const year = document.getElementById("courses-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

})();
