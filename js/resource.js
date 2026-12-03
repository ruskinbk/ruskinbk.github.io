(() => {
    "use strict";

    const params = new URLSearchParams(window.location.search);
    const grade = params.get("class") || "6";
    const subject = (params.get("subject") || "mathematics").toLowerCase();
    const subjectNames = {
        mathematics: "Mathematics",
        science: "Science",
        computer: "Computer Science"
    };
    const resourceNames = {
        notes: "Notes",
        "past-question-paper": "Past question papers",
        solutions: "Solutions"
    };
    const title = subjectNames[subject] || subject;

    document.title = `Class ${grade} ${title} Resources | RuskinBK`;
    document.getElementById("resource-grade").textContent = `CLASS ${grade}`;
    document.getElementById("resource-title").textContent = title;
    document.getElementById("resource-description").textContent =
        `Choose a type of ${title.toLowerCase()} learning resource.`;
    document.getElementById("resource-book-link").href =
        `subject.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}`;

    const status = document.getElementById("resource-status");
    document.querySelectorAll("[data-resource-type]").forEach(button => {
        button.addEventListener("click", () => {
            const name = resourceNames[button.dataset.resourceType];
            status.textContent = `${name} for Class ${grade} ${title} are not available yet.`;
        });
    });
})();