
/* RuskinBK Courses Page
   Free educational resources for Classes 6–12.
*/

(() => {
    "use strict";

    const schoolClasses = [6, 7, 8, 9, 10].map(grade => ({ grade }));
    const seniorClasses = [11, 12].map(grade => ({ grade }));

    function renderGradeSelector(items, selectorId) {
        const selector = document.getElementById(selectorId);
        if (!selector || !items.length) return;

        selector.innerHTML = items.map(item => `
            <a class="class-choice-card"
               aria-label="Class ${item.grade}: view subjects"
               href="class.html?class=${item.grade}">
                <strong>Class ${item.grade}</strong>
                <span class="class-choice-action">View subjects <i class="fas fa-arrow-right" aria-hidden="true"></i></span>
            </a>
        `).join("");
    }

    renderGradeSelector(schoolClasses, "school-grade-selector");

    renderGradeSelector(seniorClasses, "senior-grade-selector");

    // Automatically update copyright year.
    const year = document.getElementById("courses-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

})();
