(() => {
    "use strict";

    const subjectsByClass = {
        6: ["English", "Nepali", "Mathematics", "Science and Technology", "Social Studies", "Health and Physical Education", "Computer Science"],
        7: ["English", "Nepali", "Mathematics", "Science and Technology", "Social Studies", "Health and Physical Education", "Computer Science"],
        8: ["English", "Nepali", "Mathematics", "Science and Technology", "Social Studies", "Optional Mathematics", "Health and Physical Education", "Computer Science"],
        9: ["English", "Nepali", "Mathematics", "Science and Technology", "Social Studies", "Optional Mathematics", "Health and Physical Education", "Computer Science"],
        10: ["English", "Nepali", "Mathematics", "Science and Technology", "Social Studies", "Optional Mathematics", "Health and Physical Education", "Computer Science"],
        11: ["Science", "Management", "Humanities", "Education", "Law"],
        12: ["Science", "Management", "Humanities", "Education", "Law"]
    };
    const subjectSlugs = {
        "English": "english",
        "Nepali": "nepali",
        "Mathematics": "mathematics",
        "Science and Technology": "science",
        "Social Studies": "social-studies",
        "Optional Mathematics": "optional-mathematics",
        "Computer Science": "computer",
        "Health and Physical Education": "health-and-physical-education",
        "Science": "science",
        "Management": "management",
        "Humanities": "humanities",
        "Education": "education",
        "Law": "law"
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
    const grade = new URLSearchParams(window.location.search).get("class");
    const subjects = subjectsByClass[grade];
    const heading = document.getElementById("class-title");
    const gradeLabel = document.getElementById("class-grade");
    const description = document.getElementById("class-description");
    const list = document.getElementById("class-subject-list");

    if (!subjects) {
        heading.textContent = "Class not found";
        gradeLabel.textContent = "";
        description.textContent = "Choose a class between 6 and 12.";
        list.replaceChildren();
        return;
    }

    document.title = `Class ${grade} Subjects | RuskinBK`;
    gradeLabel.textContent = `CLASS ${grade}`;
    heading.textContent = "Subjects";
    description.textContent = "Choose a subject to browse its books, notes, and question papers.";
    list.innerHTML = subjects.map(subject => `
        <a class="class-subject-card" aria-label="${subject}: view available resources" href="resource.html?class=${grade}&subject=${encodeURIComponent(subjectSlugs[subject])}">
            <span class="class-subject-card-top">
                <span class="class-subject-card-icon"><i class="fas ${subjectIcons[subject] || "fa-book"}" aria-hidden="true"></i></span>
            <i class="fas fa-chevron-right class-subject-card-arrow" aria-hidden="true"></i>
            </span>
            <span class="class-subject-card-title">${subject}</span>
            <span class="class-subject-card-action">Open resources <i class="fas fa-arrow-right" aria-hidden="true"></i></span>
        </a>
    `).join("");
})();
