(() => {
    "use strict";

    const params = new URLSearchParams(window.location.search);
    const grade = params.get("class") || "6";
    const subject = (params.get("subject") || "mathematics").toLowerCase();

    const subjectNames = {
        mathematics: "Mathematics",
        science: "Science",
        computer: "Computer Science",
        english: "English",
        nepali: "Nepali",
        "social-studies": "Social Studies",
        "optional-mathematics": "Optional Mathematics",
        "health-and-physical-education": "Health and Physical Education",
        management: "Management",
        humanities: "Humanities",
        education: "Education",
        law: "Law"
    };

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    const title = subjectNames[subject] || subject;
    document.title = `Class ${grade} ${title} | RuskinBK`;
    document.getElementById("subject-grade").textContent = `CLASS ${grade}`;
    document.getElementById("subject-title").textContent = title;
    document.getElementById("book-back-to-resources").href =
        `resource.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}`;
    document.getElementById("book-notes-link").href =
        `resource.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}&resource=notes`;

    const viewer = document.getElementById("book-pdf-panel");
    const viewerFrame = document.getElementById("pdf-viewer-frame");
    const viewerTitle = document.getElementById("pdf-viewer-title");
    const closeViewerButton = document.getElementById("pdf-viewer-close");
    const fullscreenViewerButton = document.getElementById("pdf-viewer-fullscreen");
    function openPdfViewer(url, chapterTitle) {
        viewerFrame.src = url;
        viewerTitle.textContent = `${title} - ${chapterTitle}`;
        viewer.hidden = false;
        viewer.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    async function closePdfViewer() {
        if (document.fullscreenElement === viewer) {
            await document.exitFullscreen().catch(() => {});
        }
        viewer.hidden = true;
        viewerFrame.removeAttribute("src");
    }

    closeViewerButton.addEventListener("click", closePdfViewer);

    function updateFullscreenButton() {
        const isFullscreen = document.fullscreenElement === viewer;
        fullscreenViewerButton.innerHTML = isFullscreen
            ? '<i class="fas fa-compress" aria-hidden="true"></i> Exit fullscreen'
            : '<i class="fas fa-expand" aria-hidden="true"></i> Fullscreen';
        fullscreenViewerButton.setAttribute("aria-label", isFullscreen ? "Exit PDF fullscreen" : "View PDF fullscreen");
    }

    fullscreenViewerButton.addEventListener("click", async () => {
        try {
            if (document.fullscreenElement === viewer) {
                await document.exitFullscreen();
            } else if (viewer.requestFullscreen) {
                await viewer.requestFullscreen();
            }
        } catch (error) {
            // Fullscreen can be unavailable when the browser or device blocks the request.
        }
        updateFullscreenButton();
    });

    document.addEventListener("fullscreenchange", updateFullscreenButton);

    document.addEventListener("click", event => {
        const link = event.target.closest("[data-pdf-url]");
        if (!link) return;

        event.preventDefault();
        openPdfViewer(link.dataset.pdfUrl, link.dataset.chapterTitle);
    });

    fetch(`classes/class-${encodeURIComponent(grade)}/data/${encodeURIComponent(subject)}.json`)
        .then(response => {
            if (!response.ok) throw new Error("Subject resources could not be loaded.");
            return response.json();
        })
        .then(data => {
            const container = document.getElementById("subject-chapters");
            const chapters = Array.isArray(data.chapters) ? data.chapters : [];
            const chaptersById = new Map(chapters.map(chapter => [chapter.id, chapter]));
            const contents = Array.isArray(data.tableOfContents)
                ? data.tableOfContents
                : [{
                    unit: "",
                    topic: "",
                    pages: "",
                    lessons: chapters.map((chapter, index) => ({
                        number: index + 1,
                        id: chapter.id,
                        topic: chapter.title,
                        page: ""
                    }))
                }];
            const hasUnits = contents.some(unit => Boolean(unit.unit));
            const hasPageNumbers = contents.some(unit =>
                Boolean(unit.pages) ||
                (Array.isArray(unit.lessons) && unit.lessons.some(lesson => Boolean(lesson.page)))
            );

            if (!contents.some(unit =>
                (unit.unit && unit.topic) ||
                (Array.isArray(unit.lessons) && unit.lessons.length)
            )) {
                container.innerHTML = '<p class="subject-empty">No chapter resources are available yet.</p>';
                return;
            }

            const renderBookLink = (chapterId, topic) => {
                const chapter = chaptersById.get(chapterId);
                const book = chapter && chapter.resources &&
                    (chapter.resources.book || chapter.resources.notes);

                return book
                    ? `<button class="subject-resource-link" type="button"
                            data-pdf-url="${escapeHTML(book.url)}"
                            data-chapter-title="${escapeHTML(topic)}">
                           ${escapeHTML(topic)}
                       </button>`
                    : `<span>${escapeHTML(topic)}</span>`;
            };

            const rows = contents.map(unit => {
                const unitRow = unit.unit
                    ? `<tr class="subject-toc-unit">
                           <th scope="row">${escapeHTML(unit.unit)}</th>
                           <td>${renderBookLink(unit.id, unit.topic || "")}</td>
                           ${hasPageNumbers ? `<td class="subject-toc-page">${escapeHTML(unit.pages || "")}</td>` : ""}
                       </tr>`
                    : "";
                const lessonRows = (unit.lessons || []).map(lesson => {
                    const chapter = chaptersById.get(lesson.id);
                    const lessonTopic = lesson.topic || (chapter && chapter.title) || "";
                    const topicContent = renderBookLink(lesson.id, lessonTopic);

                    return `
                        <tr class="subject-toc-lesson-row">
                            <th scope="row" class="subject-toc-lesson">${hasUnits ? "Lesson" : "Chapter"} ${escapeHTML(lesson.number)}</th>
                            <td>${topicContent}</td>
                            ${hasPageNumbers ? `<td class="subject-toc-page">${escapeHTML(lesson.page || "")}</td>` : ""}
                        </tr>
                    `;
                }).join("");

                return unitRow + lessonRows;
            }).join("");

            container.innerHTML = `
                <h2 class="subject-toc-heading">Table of Contents</h2>
                <div class="subject-toc-scroll">
                    <table class="subject-toc">
                        <thead>
                            <tr>
                                <th scope="col">${hasUnits ? "Unit" : "Chapter"}</th>
                                <th scope="col">Topics</th>
                                ${hasPageNumbers ? '<th scope="col">Page No.</th>' : ""}
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            `;
        })
        .catch(error => {
            document.getElementById("subject-chapters").innerHTML =
                `<p class="subject-empty">${escapeHTML(error.message)}</p>`;
        });
})();
