(() => {
    "use strict";

    const params = new URLSearchParams(window.location.search);
    const grade = params.get("class") || "6";
    const container = document.querySelector(".learning-switcher");
    if (!container) return;

    if (container.dataset.switcher === "class") {
        const tabs = document.createElement("nav");
        tabs.className = "subject-tabs class-tabs";
        tabs.setAttribute("aria-label", "Choose a class");
        Array.from({ length: 7 }, (_, index) => {
            const classNumber = String(index + 6);
            const link = document.createElement("a");
            link.className = "subject-tab";
            link.href = `${container.dataset.target}?class=${encodeURIComponent(classNumber)}`;
            link.textContent = `Class ${classNumber}`;
            if (classNumber === grade) link.setAttribute("aria-current", "page");
            tabs.appendChild(link);
        });
        container.replaceChildren(tabs);
        return;
    }

    const subjectsByClass = {
        6: [["English", "english"], ["Nepali", "nepali"], ["Mathematics", "mathematics"], ["Science and Technology", "science"], ["Social Studies", "social-studies"], ["Health and Physical Education", "health-and-physical-education"], ["Computer Science", "computer"]],
        7: [["English", "english"], ["Nepali", "nepali"], ["Mathematics", "mathematics"], ["Science and Technology", "science"], ["Social Studies", "social-studies"], ["Health and Physical Education", "health-and-physical-education"], ["Computer Science", "computer"]],
        8: [["English", "english"], ["Nepali", "nepali"], ["Mathematics", "mathematics"], ["Science and Technology", "science"], ["Social Studies", "social-studies"], ["Optional Mathematics", "optional-mathematics"], ["Health and Physical Education", "health-and-physical-education"], ["Computer Science", "computer"]],
        9: [["English", "english"], ["Nepali", "nepali"], ["Mathematics", "mathematics"], ["Science and Technology", "science"], ["Social Studies", "social-studies"], ["Optional Mathematics", "optional-mathematics"], ["Computer Science", "computer"]],
        10: [["English", "english"], ["Nepali", "nepali"], ["Mathematics", "mathematics"], ["Science and Technology", "science"], ["Social Studies", "social-studies"], ["Optional Mathematics", "optional-mathematics"], ["Computer Science", "computer"]],
        11: [["Science", "science"], ["Management", "management"], ["Humanities", "humanities"], ["Education", "education"], ["Law", "law"]],
        12: [["Science", "science"], ["Management", "management"], ["Humanities", "humanities"], ["Education", "education"], ["Law", "law"]]
    };
    const subject = (params.get("subject") || "mathematics").toLowerCase();
    const subjects = subjectsByClass[grade] || [];
    const tabs = document.createElement("nav");
    tabs.className = "subject-tabs";
    tabs.setAttribute("aria-label", "Choose a subject");
    subjects.forEach(([name, slug]) => {
        const link = document.createElement("a");
        link.className = "subject-tab";
        link.href = `${container.dataset.target}?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(slug)}`;
        link.textContent = name;
        if (slug === subject) link.setAttribute("aria-current", "page");
        tabs.appendChild(link);
    });
    container.replaceChildren(tabs);
})();
