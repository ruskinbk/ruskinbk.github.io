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
    const title = subjectNames[subject] || subject;
    const isClassTenComputer = grade === "10" && subject === "computer";
    const isClassEightComputer = grade === "8" && subject === "computer";
    const isClassTenEnglish = grade === "10" && subject === "english";
    const isClassTenNepali = grade === "10" && subject === "nepali";
    const isClassTenSocialStudies = grade === "10" && subject === "social-studies";
    const isClassNineNepali = grade === "9" && subject === "nepali";
    const isClassNineComputer = grade === "9" && subject === "computer";
    const isClassSevenComputer = grade === "7" && subject === "computer";
    const isClassEightMathematics = grade === "8" && subject === "mathematics";

    document.title = `Class ${grade} ${title} Resources | RuskinBK`;
    document.getElementById("resource-grade").textContent = `CLASS ${grade}`;
    document.getElementById("resource-title").textContent = title;
    document.getElementById("resource-description").textContent =
        `Choose a type of ${title.toLowerCase()} learning resource.`;
    document.getElementById("resource-back-to-courses").href =
        `class.html?class=${encodeURIComponent(grade)}`;
    document.getElementById("resource-book-link").href =
        `subject.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}`;

    const status = document.getElementById("resource-status");
    const resourceShell = document.querySelector(".resource-shell");
    const resourceChoiceHeader = document.querySelector(".resource-choice-header");
    const resourceMain = document.querySelector(".resource-main");
    const notesViewer = document.getElementById("class-notes-viewer");
    const pastQuestionViewer = document.getElementById("past-question-viewer");
    const notesChapterList = notesViewer.querySelector("#notes-chapter-list");
    const notesContent = notesViewer.querySelector("#notes-chapter-content");
    const notesExerciseLink = notesViewer.querySelector("#notes-exercise-link");
    const notesGrade = notesViewer.querySelector("#notes-reader-grade");
    const notesSubject = notesViewer.querySelector("#notes-reader-subject");
    const notesQuestionBank = notesViewer.querySelector("#notes-question-bank");
    const notesPrevious = notesViewer.querySelector(".notes-previous");
    const notesNext = notesViewer.querySelector(".notes-next");
    const notesActivitiesOption = notesViewer.querySelector("#notes-activities-option");
    const notesPracticeQuestionsOption = notesViewer.querySelector("#notes-practice-questions-option");
    const pastQuestionGrade = pastQuestionViewer.querySelector("#past-question-grade");
    const pastQuestionSubject = pastQuestionViewer.querySelector("#past-question-subject");
    const pastQuestionContent = pastQuestionViewer.querySelector("#past-question-content");
    const questionPaperList = pastQuestionViewer.querySelector("#question-paper-list");
    const pastQuestionBack = pastQuestionViewer.querySelector("#past-question-back-to-resources");
    const pastQuestionNotesLink = pastQuestionViewer.querySelector("#past-question-notes-link");
    const classTenComputerChapters = [
        { id: "network", title: "Computer Network and Communication", notesPath: notesFilePath("network") },
        { id: "database", title: "Database Management System", notesPath: notesFilePath("database") },
        { id: "multimedia", title: "Multimedia", notesPath: notesFilePath("multimedia") },
        { id: "python", title: "Programming in Python", notesPath: notesFilePath("python") },
        { id: "ai", title: "AI and Contemporary Technologies", notesPath: notesFilePath("ai") }
    ];
    const classEightComputerChapters = [
        { id: "1fundamentals", title: "Computer Fundamentals" },
        { id: "2history", title: "History of Computer" },
        { id: "3generation", title: "Generation of Computer" },
        { id: "4classification", title: "Classification of Computer" },
        { id: "5hardware_software", title: "Computer Hardware And Software" },
        { id: "6os", title: "Operating System" },
        { id: "7word", title: "Microsoft Word" },
        { id: "8excel", title: "Microsoft Excel" },
        { id: "9ppt", title: "Microsoft PowerPoint" },
        { id: "10html", title: "HTML" },
        { id: "11ict", title: "Cyber Law, Ethics and ICT" },
        { id: "12virus", title: "Computer Virus" },
        { id: "13network", title: "Computer Network" },
        { id: "14numbersys", title: "Number System" },
        { id: "15photoshop", title: "Adobe Photoshop" },
        { id: "16multimedia", title: "Multimedia" },
        { id: "17proglang", title: "Programming Language" },
        { id: "18progtools", title: "Programming Tools & Techniques" },
        { id: "19qbasic", title: "QBASIC Programming Language" }
    ];
    const classNineComputerChapters = [
        { id: "1computersystem", title: "Computer System" },
        { id: "2numsystem", title: "Number System" },
        { id: "3blockprog", title: "Block Programming" },
        { id: "4webtech", title: "Web Technology" },
        { id: "5internet", title: "Internet and Social Media" },
        { id: "6cybersec", title: "Cyber Security and Digital Citizenship" },
        { id: "7progpython", title: "Concept of Programming" }
    ];
    const classSevenComputerChapters = [
        { id: "1fundamentals", title: "Computer Fundamentals" },
        { id: "2history", title: "History of Computer" },
        { id: "3generation", title: "Generations of Computer" },
        { id: "4hardware_software", title: "Computer Hardware and Software" },
        { id: "5classification", title: "Classification of Computer" },
        { id: "6os", title: "Operating System" },
        { id: "7word", title: "Microsoft Word" },
        { id: "8excel", title: "Microsoft Excel" },
        { id: "9ppt", title: "Microsoft PowerPoint" },
        { id: "10ict", title: "ICT" },
        { id: "11virus", title: "Computer Virus" },
        { id: "12network", title: "Computer Network" },
        { id: "13network", title: "Computer Network" },
        { id: "14numbersys", title: "Number System" },
        { id: "15photoshop", title: "Adobe Photoshop" },
        { id: "16multimedia", title: "Multimedia" },
        { id: "17progtools", title: "Programming Tools" },
        { id: "18qbasic", title: "QBASIC Programming" }
    ];
    const classTenNepaliChapters = [
        { id: "1ujyalo_yatra", title: "उज्यालो यात्रा" },
        { id: "2ghar_jhagada", title: "घरझगडा" },
        { id: "3ayurveda", title: "चिकित्सा विज्ञान र आयुर्वेद चिकित्सा" },
        { id: "4yesto_nahos", title: "यस्तो कहिल्यै नहोस्" },
        { id: "5laxmiparsaddevkota", title: "लक्ष्मीप्रसाद देवकोटा" },
        { id: "6adhikarkartabya", title: "अधिकार ठुलो कि कर्तव्य ठुलो ?" },
        { id: "7satru", title: "शत्रु" },
        { id: "8shramrasip", title: "नेपाली हामो श्रम र सिप" },
        { id: "9merodesh", title: "मेरो देशको शिक्षा" },
        { id: "10bebasahik_chithi", title: "व्यावसायिक चिठी" },
        { id: "11kartabya", title: "कर्तव्य" },
        { id: "12pablo_picasso", title: "पाब्लो पिकासो" },
        { id: "13pakhnos", title: "पख्नोस" },
        { id: "14gharkomaya", title: "घरको माया" },
        { id: "15gaumathikabita", title: "गाउँमाथि एउटा कविता" },
        { id: "16aayam", title: "आयाम" }
    ];
    const classTenEnglishChapters = [
        { id: "unit1", title: "Current Affairs and Issues", notesPath: notesFilePath("unit1") },
        { id: "unit2", title: "Festivals and Celebrations", notesPath: notesFilePath("unit2") },
        { id: "unit3", title: "Health and Wellness", notesPath: notesFilePath("unit3") },
        { id: "unit4", title: "Work and Leisure", notesPath: notesFilePath("unit4") },
        { id: "unit5", title: "Science and Experiments", notesPath: notesFilePath("unit5") },
        { id: "unit6", title: "Food & Cuisine", notesPath: notesFilePath("unit6") },
        { id: "unit7", title: "Cyber Security", notesPath: notesFilePath("unit7") },
        { id: "unit8", title: "Hobbies & Interests", notesPath: notesFilePath("unit8") },
        { id: "unit9", title: "History & Culture", notesPath: notesFilePath("unit9") },
        { id: "unit10", title: "Games & Sports", notesPath: notesFilePath("unit10") },
        { id: "unit11", title: "Ethics & Morality", notesPath: notesFilePath("unit11") },
        { id: "unit12", title: "Nature & Development", notesPath: notesFilePath("unit12") },
        { id: "unit13", title: "Population & Migration", notesPath: notesFilePath("unit13") },
        { id: "unit14", title: "Travel & Adventure", notesPath: notesFilePath("unit14") },
        { id: "unit15", title: "People and Places", notesPath: notesFilePath("unit15") },
        { id: "unit16", title: "Success and Celebration", notesPath: notesFilePath("unit16") },
        { id: "unit17", title: "Countries and Towns", notesPath: notesFilePath("unit17") },
        { id: "unit18", title: "Media and Entertainment", notesPath: notesFilePath("unit18") }
    ];
    const classTenSocialStudiesChapters = [
        { id: "1samaj", title: "सामाजिकीकरण" },
        { id: "2bikas", title: "मानव विकास सूचकाङ्क (Human Development Index - HDI)" },
        { id: "3mulyamanyeta", title: "हाम्रा राष्ट्रिय सम्पदा" },
        { id: "4samasya", title: "मानव बेचबिखन : एक गम्भीर सामाजिक समस्या" },
        { id: "5nagarik", title: "व्यवस्थापिका" },
        { id: "6prithivi", title: "हावापानीमा प्रभाव पार्ने तत्त्वहरू" },
        { id: "7bigat", title: "वि.सं. २००७ सालको क्रान्ति र दिल्ली सम्झौता" },
        { id: "8aarthik", title: "उर्जा र विकास" },
        { id: "9antarastriya", title: "नेपालको परराष्ट्र नीति" },
        { id: "10janasankhya", title: "नेपालको जनसङ्ख्याको आकार र वृद्धिदर" }
    ].map(chapter => ({
        ...chapter,
        notesPath: `classes/class-10/notes/social/${chapter.id}.md`
    }));

    function notesFilePath(chapterId) {
        return `classes/class-${encodeURIComponent(grade)}/notes/${encodeURIComponent(subject)}/${encodeURIComponent(chapterId)}.md`;
    }

    function fallbackChapters() {
        return [{ id: "overview", title: "Notes Overview", notesPath: notesFilePath("overview") }];
    }

    function getChaptersFromData(data) {
        const chapters = [];

        function addChapter(id, chapterTitle) {
            const cleanTitle = String(chapterTitle || "").trim();
            if (cleanTitle) {
                chapters.push({
                    id: String(id || `chapter-${chapters.length + 1}`),
                    title: cleanTitle,
                    notesPath: notesFilePath(id || `chapter-${chapters.length + 1}`)
                });
            }
        }

        if (Array.isArray(data.tableOfContents)) {
            data.tableOfContents.forEach(unit => {
                if (Array.isArray(unit.lessons) && unit.lessons.length) {
                    unit.lessons.forEach(lesson => addChapter(lesson.id, lesson.topic));
                } else {
                    addChapter(unit.id, unit.topic);
                }
            });
        }

        if (!chapters.length && Array.isArray(data.chapters)) {
            data.chapters.forEach(chapter => addChapter(chapter.id, chapter.title));
        }

        return chapters.length ? chapters : fallbackChapters();
    }

    async function loadNoteChapters() {
        if (isClassEightMathematics) {
            return [{
                id: "formula",
                title: "Mathematics Formula Sheet",
                notesPath: "classes/class-8/notes/math/formula.md"
            }];
        }
        if (isClassNineComputer) {
            return classNineComputerChapters.map(chapter => ({
                ...chapter,
                notesPath: notesFilePath(chapter.id)
            }));
        }
        if (isClassSevenComputer) {
            return classSevenComputerChapters.map(chapter => ({
                ...chapter,
                notesPath: notesFilePath(chapter.id)
            }));
        }
        if (isClassEightComputer) {
            return classEightComputerChapters.map(chapter => ({
                ...chapter,
                notesPath: notesFilePath(chapter.id)
            }));
        }
        if (isClassTenComputer) return classTenComputerChapters;
        if (isClassTenEnglish) return classTenEnglishChapters;
        if (isClassTenSocialStudies) return classTenSocialStudiesChapters;
        if (isClassTenNepali) {
            return classTenNepaliChapters.map(chapter => ({
                ...chapter,
                notesPath: notesFilePath(chapter.id)
            }));
        }
        if (isClassNineNepali) {
            return [
                { id: "megh_bijuli_bibaha", title: "मेघ बिजुली विवाह" },
                { id: "swad", title: "स्वाद"},
                { id: "karesabari", title: "करेसाबारी"},
                { id: "nibedan", title: "निवेदन"},
                { id: "satyamohan_joshi", title: "सत्यमोहन जोशी"},
                { id: "paryawaran_santulan", title: "पर्यावरण सन्तुलन"},
                { id: "kalajitko_katha", title: "कालजित र अजङ्गको राक्षसको कथा"},
                { id: "sarangima_desh", title: "सारङ्गीमा देश"},
                { id: "kanchanjanghalai_niyalda", title: "कन्चनजंघालाई नियाल्दा"},
                { id: "bhumika", title: "व्यक्तित्व विकासमा विद्यालयको भूमिका"},
                { id: "samaya_pida", title: "समय पीडा"},
                { id: "michael_faraday", title: "माइकल फराडे"},
                { id: "karyalayi_chithi", title: "कार्यालयीय चिठी"},
                { id: "lokbaja", title: "नेपाली लोकबाजा"},
                { id: "aamako_tasbir", title: "आमाको तस्वीर"},
                { id: "bhabishya_nirman", title: "भविष्य निर्माण" }
            ].map(chapter => ({
                ...chapter,
                notesPath: `classes/class-9/notes/nepali/${chapter.id}.md`
            }));
        }

        const url = `classes/class-${encodeURIComponent(grade)}/data/${encodeURIComponent(subject)}.json`;
        let response;
        try {
            response = await fetch(url);
        } catch {
            throw new Error("The subject chapter list could not be loaded. Check your connection and try again.");
        }

        if (response.status === 404) return fallbackChapters();
        if (!response.ok) {
            throw new Error(`The subject chapter list could not be loaded (HTTP ${response.status}).`);
        }

        const json = await response.text();
        if (!json.trim()) return fallbackChapters();

        let data;
        try {
            data = JSON.parse(json);
        } catch {
            throw new Error("The subject chapter data is not valid JSON.");
        }

        return getChaptersFromData(data);
    }

    function appendText(parent, tagName, text) {
        const element = document.createElement(tagName);
        element.textContent = text;
        parent.appendChild(element);
        return element;
    }

    function appendInlineMarkdown(parent, text) {
        const pattern = /!?\[[^\]]*\]\((?:<[^>]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\)|\[[^\]]+\]\((?:<[^>]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\)|`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|~~[^~]+~~|\*[^*\n]+\*|_[^_\n]+_/g;
        let lastIndex = 0;

        for (const match of text.matchAll(pattern)) {
            if (match.index > lastIndex) {
                parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }

            const token = match[0];
            const link = token.match(/^(!?)\[([^\]]*)\]\((<[^>]+>|[^)\s]+)(?:\s+["']([^"']*)["'])?\)$/);
            if (link) {
                const destination = link[3].replace(/^<|>$/g, "");
                let safeDestination = false;
                try {
                    const parsedUrl = new URL(destination, window.location.href);
                    safeDestination = ["http:", "https:", "mailto:", "tel:"].includes(parsedUrl.protocol);
                } catch {
                    safeDestination = false;
                }

                if (safeDestination && link[1]) {
                    const image = document.createElement("img");
                    image.src = destination;
                    image.alt = link[2];
                    if (link[4]) image.title = link[4];
                    parent.appendChild(image);
                } else if (safeDestination) {
                    const anchor = document.createElement("a");
                    anchor.href = destination;
                    anchor.textContent = link[2];
                    if (link[4]) anchor.title = link[4];
                    if (/^https?:/i.test(destination)) {
                        anchor.target = "_blank";
                        anchor.rel = "noopener noreferrer";
                    }
                    parent.appendChild(anchor);
                } else {
                    parent.appendChild(document.createTextNode(token));
                }
            } else {
                let element;
                let value;
                if (token.startsWith("**") || token.startsWith("__")) {
                    element = document.createElement("strong");
                    value = token.slice(2, -2);
                } else if (token.startsWith("~~")) {
                    element = document.createElement("del");
                    value = token.slice(2, -2);
                } else if (token.startsWith("`")) {
                    element = document.createElement("code");
                    value = token.slice(1, -1);
                } else {
                    element = document.createElement("em");
                    value = token.slice(1, -1);
                }
                element.textContent = value;
                parent.appendChild(element);
            }
            lastIndex = match.index + token.length;
        }

        if (lastIndex < text.length) {
            parent.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
    }

    function renderMarkdown(markdown, container = notesContent) {
        const fragment = document.createDocumentFragment();
        let paragraphLines = [];
        let listStack = [];
        let codeLines = null;
        let codeFence = null;
        const lines = markdown.replace(/\r\n?/g, "\n").split("\n");

        function flushParagraph() {
            if (!paragraphLines.length) return;
            const paragraph = document.createElement("p");
            paragraphLines.forEach((line, index) => {
                appendInlineMarkdown(paragraph, line.text);
                if (index < paragraphLines.length - 1) {
                    if (line.hardBreak) paragraph.appendChild(document.createElement("br"));
                    else paragraph.appendChild(document.createTextNode(" "));
                }
            });
            fragment.appendChild(paragraph);
            paragraphLines = [];
        }

        function closeList() {
            listStack = [];
        }

        function createList(type, indent, parentItem = null, start = 1, marker = "") {
            const list = document.createElement(type);
            if (type === "ol" && start !== 1) list.start = start;
            if (type === "ol" && /^[a-zA-Z]\)$|^\([a-zA-Z]\)$/.test(marker)) {
                list.classList.add("alpha-paren-list");
            }
            if (parentItem) parentItem.appendChild(list);
            else fragment.appendChild(list);
            const entry = { type, indent, list, lastItem: null };
            listStack.push(entry);
            return entry;
        }

        function appendCodeBlock(lines) {
            const pre = document.createElement("pre");
            const code = document.createElement("code");
            code.textContent = lines.join("\n");
            pre.appendChild(code);
            fragment.appendChild(pre);
        }

        function isTableRow(line) {
            return /^\s*\|.*\|\s*$/.test(line);
        }

        function parseTableCells(line, separator = "|") {
            if (separator === "\t") return line.trim().split(/\t+/).map(cell => cell.trim());
            return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
        }

        function isTableSeparator(line) {
            return isTableRow(line) && parseTableCells(line).every(cell => /^:?-{3,}:?$/.test(cell));
        }

        function isHorizontalRule(line) {
            const marker = line.trim();
            return /^(?:\*\s*){3,}$/.test(marker) || /^(?:-\s*){3,}$/.test(marker) || /^(?:_\s*){3,}$/.test(marker);
        }

        function isTabSeparatedRow(line) {
            return line.includes("\t") && line.trim().split(/\t+/).length > 1;
        }

        function renderTable(tableLines, separator = "|") {
            const dataRows = tableLines.filter(row => !isTableSeparator(row));
            if (!dataRows.length) return;

            const headerCells = parseTableCells(dataRows[0], separator);
            const separatorRow = tableLines.find(isTableSeparator);
            const alignments = separatorRow
                ? parseTableCells(separatorRow).map(cell =>
                    cell.startsWith(":") && cell.endsWith(":") ? "center" :
                        cell.endsWith(":") ? "right" : cell.startsWith(":") ? "left" : ""
                )
                : [];
            const wrapper = document.createElement("div");
            wrapper.className = "notes-table-scroll";
            const table = document.createElement("table");
            table.className = "notes-table";
            const thead = document.createElement("thead");
            const headerRow = document.createElement("tr");
            headerCells.forEach((text, index) => {
                const cell = document.createElement("th");
                appendInlineMarkdown(cell, text);
                if (alignments[index]) cell.style.textAlign = alignments[index];
                headerRow.appendChild(cell);
            });
            thead.appendChild(headerRow);
            table.appendChild(thead);

            const tbody = document.createElement("tbody");
            dataRows.slice(1).forEach(row => {
                const cells = parseTableCells(row, separator);
                const tableRow = document.createElement("tr");
                if (cells.length === 1 && headerCells.length > 1) {
                    const cell = document.createElement("td");
                    cell.colSpan = headerCells.length;
                    appendInlineMarkdown(cell, cells[0]);
                    tableRow.appendChild(cell);
                } else {
                    for (let index = 0; index < headerCells.length; index++) {
                        const cell = document.createElement("td");
                        appendInlineMarkdown(cell, cells[index] || "");
                        if (alignments[index]) cell.style.textAlign = alignments[index];
                        tableRow.appendChild(cell);
                    }
                }
                tbody.appendChild(tableRow);
            });
            table.appendChild(tbody);
            wrapper.appendChild(table);
            fragment.appendChild(wrapper);
        }

        for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
            const line = lines[lineIndex];
            if (codeLines !== null) {
                const closingFence = line.trim().match(/^(`+|~+)\s*$/);
                if (closingFence && closingFence[1][0] === codeFence[0] && closingFence[1].length >= codeFence.length) {
                    appendCodeBlock(codeLines);
                    codeLines = null;
                    codeFence = null;
                } else {
                    codeLines.push(line);
                }
                continue;
            }

            const openingFence = line.match(/^\s*(`{3,}|~{3,})/);
            if (openingFence) {
                flushParagraph();
                closeList();
                codeLines = [];
                codeFence = openingFence[1];
                continue;
            }

            const tableSeparator = isTableRow(line) ? "|" : isTabSeparatedRow(line) ? "\t" : null;
            if (tableSeparator) {
                flushParagraph();
                closeList();
                const tableLines = [];
                while (lineIndex < lines.length && (
                    tableSeparator === "|"
                        ? isTableRow(lines[lineIndex])
                        : isTabSeparatedRow(lines[lineIndex])
                )) {
                    tableLines.push(lines[lineIndex]);
                    lineIndex++;
                }
                lineIndex--;
                if (tableLines.length > 1 || (tableSeparator === "|" && isTableSeparator(tableLines[0]))) {
                    renderTable(tableLines, tableSeparator);
                    continue;
                }
            }

            if (/^\s*\|/.test(line) && isTableSeparator(line)) {
                continue;
            }

            const heading = line.match(/^(#{1,6})[ \t]*(.+?)[ \t]*#*[ \t]*$/);
            const setextHeading = line.trim() && (lines[lineIndex + 1] || "").match(/^ {0,3}(=+|-+)\s*$/);
            const numberedHeading = line.match(/^(\d+)\.\s+([A-Z][A-Z &]+)$/);
            const listItem = line.match(/^([ \t]*)([-*+]|\d+[.)]|[a-zA-Z]\)|\([a-zA-Z]\))\s+(.+)$/);
            const quote = line.match(/^>\s?(.*)$/);

            if (!line.trim()) {
                flushParagraph();
                const nextListItem = (lines[lineIndex + 1] || "").match(/^([ \t]*)([-*+]|\d+[.)])\s+(.+)$/);
                const nextIndent = nextListItem
                    ? nextListItem[1].replace(/\t/g, "    ").length
                    : -1;
                const nextType = nextListItem && (/^\d|^[a-zA-Z]\)|^\([a-zA-Z]\)$/.test(nextListItem[2]) ? "ol" : "ul");
                const continuesList = nextListItem && listStack.some(entry =>
                    entry.indent === nextIndent && entry.type === nextType
                );
                if (!continuesList) closeList();
            } else if (heading) {
                flushParagraph();
                closeList();
                const headingLevel = Math.min(heading[1].length + 1, 6);
                const element = document.createElement(`h${headingLevel}`);
                appendInlineMarkdown(element, heading[2]);
                fragment.appendChild(element);
            } else if (setextHeading) {
                flushParagraph();
                closeList();
                const element = document.createElement(setextHeading[1].startsWith("=") ? "h2" : "h3");
                appendInlineMarkdown(element, line.trim());
                fragment.appendChild(element);
                lineIndex++;
            } else if (numberedHeading) {
                flushParagraph();
                closeList();
                const element = document.createElement("h4");
                element.textContent = `${numberedHeading[1]}. ${numberedHeading[2].trim()}`;
                fragment.appendChild(element);
            } else if (listItem) {
                flushParagraph();
                const indentation = listItem[1].replace(/\t/g, "    ").length;
                const listType = /^\d|^[a-zA-Z]\)|^\([a-zA-Z]\)$/.test(listItem[2]) ? "ol" : "ul";
                const listStart = /^\d/.test(listItem[2]) ? parseInt(listItem[2], 10) : 1;

                while (listStack.length && listStack[listStack.length - 1].indent > indentation) {
                    listStack.pop();
                }

                let currentList = listStack[listStack.length - 1];
                if (currentList && currentList.indent === indentation && currentList.type !== listType) {
                    listStack.pop();
                    currentList = listStack[listStack.length - 1];
                    const parentItem = currentList && currentList.indent < indentation
                        ? currentList.lastItem
                        : null;
                    currentList = createList(listType, indentation, parentItem, listStart, listItem[2]);
                } else if (!currentList || currentList.indent < indentation) {
                    const parentItem = currentList ? currentList.lastItem : null;
                    currentList = createList(listType, indentation, parentItem, listStart, listItem[2]);
                }

                const item = document.createElement("li");
                if (listType === "ol" && /^\d/.test(listItem[2])) item.value = parseInt(listItem[2], 10);
                appendInlineMarkdown(item, listItem[3]);
                currentList.list.appendChild(item);
                currentList.lastItem = item;
            } else if (quote) {
                flushParagraph();
                closeList();
                const quoteLines = [quote[1]];
                while (lineIndex + 1 < lines.length) {
                    const nextQuote = lines[lineIndex + 1].match(/^>\s?(.*)$/);
                    if (!nextQuote) break;
                    quoteLines.push(nextQuote[1]);
                    lineIndex++;
                }
                const blockquote = document.createElement("blockquote");
                const isSqlCode = quoteLines.some(quoteLine =>
                    /^\s*(CREATE|ALTER|INSERT|SELECT|UPDATE|DELETE|DROP|USE|FROM|WHERE|ADD)\b/i.test(quoteLine)
                );
                if (isSqlCode) {
                    const pre = document.createElement("pre");
                    const code = document.createElement("code");
                    code.textContent = quoteLines.join("\n");
                    pre.appendChild(code);
                    blockquote.appendChild(pre);
                } else {
                    const paragraph = document.createElement("p");
                    quoteLines.forEach((quoteLine, index) => {
                        if (index) paragraph.appendChild(document.createElement("br"));
                        appendInlineMarkdown(paragraph, quoteLine);
                    });
                    blockquote.appendChild(paragraph);
                }
                fragment.appendChild(blockquote);
            } else if (isHorizontalRule(line)) {
                flushParagraph();
                closeList();
                fragment.appendChild(document.createElement("hr"));
            } else {
                closeList();
                const hardBreak = /(?: {2,}|\\)$/.test(line);
                const paragraphText = line.replace(/(?: {2,}|\\)$/, "").trim();
                paragraphLines.push({ text: paragraphText, hardBreak });
            }
        }

        flushParagraph();
        if (codeLines !== null) appendCodeBlock(codeLines);
        container.replaceChildren(fragment);
        if (window.MathJax?.typesetPromise) {
            window.MathJax.typesetPromise([container]).catch(() => {});
        }
    }

    let activeNoteRequest = 0;
    async function loadMarkdown(path) {
        let response;
        try {
            response = await fetch(path);
        } catch {
            throw new Error("The Markdown file could not be loaded. Check your connection and try again.");
        }

        if (response.status === 404) return null;
        if (!response.ok) {
            throw new Error(`The Markdown file could not be loaded (HTTP ${response.status}).`);
        }

        let markdown;
        try {
            markdown = await response.text();
        } catch {
            throw new Error("The Markdown file could not be read. Please try again later.");
        }

        return markdown.trim() ? markdown : null;
    }

    function addSolutionsToggle(container, requestId, solutionPath) {
        const toggle = document.createElement("button");
        const solutions = document.createElement("section");
        const solutionsId = `notes-solutions-${requestId}`;
        let loaded = false;
        let loading = false;

        toggle.type = "button";
        toggle.className = "notes-solution-toggle";
        toggle.textContent = "Show solutions";
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", solutionsId);

        solutions.id = solutionsId;
        solutions.className = "notes-solution-content";
        solutions.hidden = true;
        solutions.setAttribute("aria-label", "Solutions");

        container.append(toggle, solutions);
        toggle.addEventListener("click", async () => {
            solutions.hidden = !solutions.hidden;
            const showSolutions = !solutions.hidden;
            toggle.textContent = showSolutions ? "Hide solutions" : "Show solutions";
            toggle.setAttribute("aria-expanded", String(showSolutions));
            if (!showSolutions || loaded || loading) return;

            loading = true;
            toggle.disabled = true;
            solutions.replaceChildren();
            appendText(solutions, "p", "Loading solutions...");

            try {
                const markdown = await loadMarkdown(solutionPath);
                if (requestId !== activeNoteRequest) return;
                solutions.replaceChildren();
                if (markdown) {
                    renderMarkdown(markdown, solutions);
                    loaded = true;
                } else {
                    appendText(solutions, "p", `Solutions for Class ${grade} ${title} are being prepared.`);
                }
            } catch (error) {
                if (!(error instanceof Error)) throw error;
                if (requestId !== activeNoteRequest) return;
                solutions.replaceChildren();
                appendText(solutions, "p", error.message);
            } finally {
                loading = false;
                toggle.disabled = false;
            }
        });

        return toggle;
    }

    async function renderSelectedChapter(chapter) {
        const requestId = ++activeNoteRequest;
        notesContent.replaceChildren();
        appendText(notesContent, "p", "Loading notes...");

        let markdown;
        try {
            markdown = await loadMarkdown(chapter.notesPath);
        } catch (error) {
            if (!(error instanceof Error)) throw error;
            if (requestId !== activeNoteRequest) return;
            notesContent.replaceChildren();
            appendText(notesContent, "h2", "Notes could not be loaded");
            appendText(notesContent, "p", error.message);
            return;
        }

        if (requestId !== activeNoteRequest) return;
        if (!markdown) {
            notesContent.replaceChildren();
            appendText(notesContent, "h2", chapter.title);
            appendText(notesContent, "p", `Notes for Class ${grade} ${title} are being prepared. Please check back soon.`);
            return;
        }
        renderMarkdown(markdown);
    }

    function initializeChapterNavigation(chapters) {
        notesChapterList.replaceChildren();
        chapters.forEach((chapter, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.dataset.note = chapter.id;
            button.textContent = chapter.title;
            if (index === 0) {
                button.classList.add("is-active");
                button.setAttribute("aria-current", "page");
            }
            notesChapterList.appendChild(button);
        });

        let currentChapter = 0;
        function selectChapter(index) {
            currentChapter = (index + chapters.length) % chapters.length;
            const chapterButtons = notesChapterList.querySelectorAll("button");
            chapterButtons.forEach((button, buttonIndex) => {
                const active = buttonIndex === currentChapter;
                button.classList.toggle("is-active", active);
                if (active) button.setAttribute("aria-current", "page");
                else button.removeAttribute("aria-current");
            });

            const exerciseUrl = chapters[currentChapter].exerciseUrl;
            notesExerciseLink.hidden = !exerciseUrl;
            if (exerciseUrl) notesExerciseLink.href = exerciseUrl;

            void renderSelectedChapter(chapters[currentChapter]);
            notesPrevious.querySelector("span").textContent =
                chapters[(currentChapter - 1 + chapters.length) % chapters.length].title;
            notesNext.querySelector("span").textContent =
                chapters[(currentChapter + 1) % chapters.length].title;
        }

        notesChapterList.addEventListener("click", event => {
            const button = event.target.closest("button[data-note]");
            if (button) selectChapter(Array.from(notesChapterList.children).indexOf(button));
        });
        notesPrevious.addEventListener("click", () => selectChapter(currentChapter - 1));
        notesNext.addEventListener("click", () => selectChapter(currentChapter + 1));

        void renderSelectedChapter(chapters[currentChapter]);
        notesPrevious.querySelector("span").textContent =
            chapters[(currentChapter - 1 + chapters.length) % chapters.length].title;
        notesNext.querySelector("span").textContent =
            chapters[(currentChapter + 1) % chapters.length].title;
    }

    async function openNotes(resourceType = "notes") {
        const isActivities = resourceType === "classroom-activities";
        const resourceName = isActivities ? "Classroom Activities" : "Notes";
        resourceShell.hidden = true;
        resourceChoiceHeader.hidden = true;
        pastQuestionViewer.hidden = true;
        notesViewer.hidden = false;
        resourceMain?.classList.add("is-notes-open");
        document.title = `Class ${grade} ${title} ${resourceName} | RuskinBK`;
        notesViewer.setAttribute("aria-label", `Class ${grade} ${title} ${resourceName.toLowerCase()}`);
        notesGrade.textContent = grade === "10" ? "SEE Class 10" : `Class ${grade}`;
        notesSubject.textContent = title;
        notesViewer.classList.remove("is-classroom-activities");
        notesContent.replaceChildren();
        appendText(notesContent, "p", `Loading ${resourceName.toLowerCase()} chapter list...`);
        document.getElementById("notes-back-to-resources").href =
            `resource.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}`;
        notesQuestionBank.href =
            `resource.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}&resource=past-question-paper`;
        notesQuestionBank.innerHTML = '<i class="fas fa-clipboard-list" aria-hidden="true"></i> Question Bank';
        notesViewer.querySelector("#notes-back-to-resources").focus();

        async function showClassroomActivities() {
            notesPracticeQuestionsOption.classList.remove("is-active");
            notesPracticeQuestionsOption.removeAttribute("aria-current");
            notesChapterList.querySelectorAll("button").forEach(button => {
                button.classList.remove("is-active");
                button.removeAttribute("aria-current");
            });
            notesActivitiesOption.classList.add("is-active");
            notesActivitiesOption.setAttribute("aria-current", "page");
            notesExerciseLink.hidden = true;
            notesViewer.querySelector(".notes-chapter-pagination").hidden = true;
            notesContent.replaceChildren();
            appendText(notesContent, "p", "Loading classroom activities...");
            const requestId = ++activeNoteRequest;
            const activityPath = `classes/class-${encodeURIComponent(grade)}/data/class-activity/${encodeURIComponent(subject)}.md`;
            try {
                const markdown = await loadMarkdown(activityPath);
                if (requestId !== activeNoteRequest) return;
                notesContent.replaceChildren();
                if (markdown) {
                    renderMarkdown(markdown);
                } else {
                    appendText(notesContent, "h2", "Classroom Activities");
                    appendText(notesContent, "p", `Classroom activities and projects for Class ${grade} ${title} are being prepared. Please check back soon.`);
                }
            } catch (error) {
                if (!(error instanceof Error) || requestId !== activeNoteRequest) return;
                notesContent.replaceChildren();
                appendText(notesContent, "h2", "Classroom Activities could not be loaded");
                appendText(notesContent, "p", error.message);
            }
        }

        async function showPracticeQuestions() {
            notesActivitiesOption.classList.remove("is-active");
            notesActivitiesOption.removeAttribute("aria-current");
            notesChapterList.querySelectorAll("button").forEach(button => {
                button.classList.remove("is-active");
                button.removeAttribute("aria-current");
            });
            notesPracticeQuestionsOption.classList.add("is-active");
            notesPracticeQuestionsOption.setAttribute("aria-current", "page");
            notesExerciseLink.hidden = true;
            notesViewer.querySelector(".notes-chapter-pagination").hidden = true;
            notesContent.replaceChildren();
            appendText(notesContent, "p", "Loading practice questions...");

            const requestId = ++activeNoteRequest;
            const practiceSubject = subject === "optional-mathematics" ? "optmath" : subject;
            const practicePath = `classes/class-${encodeURIComponent(grade)}/data/practice-questions/${encodeURIComponent(practiceSubject)}.md`;
            try {
                const markdown = await loadMarkdown(practicePath);
                if (requestId !== activeNoteRequest) return;
                notesContent.replaceChildren();
                if (markdown) {
                    renderMarkdown(markdown);
                } else {
                    appendText(notesContent, "h2", "Practice Questions");
                    appendText(notesContent, "p", `Practice questions for Class ${grade} ${title} are being prepared.`);
                }
            } catch (error) {
                if (!(error instanceof Error) || requestId !== activeNoteRequest) return;
                notesContent.replaceChildren();
                appendText(notesContent, "h2", "Practice Questions could not be loaded");
                appendText(notesContent, "p", error.message);
            }
        }

        notesActivitiesOption.classList.remove("is-active");
        notesActivitiesOption.removeAttribute("aria-current");
        notesActivitiesOption.onclick = () => void showClassroomActivities();
        notesPracticeQuestionsOption.classList.remove("is-active");
        notesPracticeQuestionsOption.removeAttribute("aria-current");
        notesPracticeQuestionsOption.onclick = () => void showPracticeQuestions();
        notesChapterList.onclick = event => {
            const button = event.target.closest("button[data-note]");
            if (button) {
                notesActivitiesOption.classList.remove("is-active");
                notesActivitiesOption.removeAttribute("aria-current");
                notesPracticeQuestionsOption.classList.remove("is-active");
                notesPracticeQuestionsOption.removeAttribute("aria-current");
                notesViewer.querySelector(".notes-chapter-pagination").hidden = false;
            }
        };

        if (isActivities) {
            try {
                initializeChapterNavigation(await loadNoteChapters());
            } catch (error) {
                if (!(error instanceof Error)) throw error;
            }
            void showClassroomActivities();
            return;
        }

        notesViewer.querySelector(".notes-chapter-pagination").hidden = false;
        try {
            initializeChapterNavigation(await loadNoteChapters());
        } catch (error) {
            if (!(error instanceof Error)) throw error;
            notesChapterList.replaceChildren();
            notesContent.replaceChildren();
            appendText(notesContent, "h2", `${resourceName} could not be loaded`);
            appendText(notesContent, "p", error.message);
        }
    }

    function getQuestionPapers() {
        if (["6", "7", "8", "9"].includes(grade) && subject === "computer") {
            return [
                { id: "pabson_firstterm", title: "PABSON First Terminal Examination" },
                { id: "pabson_secterm", title: "PABSON Second Terminal Examination" },
                { id: "pabson_thirdterm", title: "PABSON Third Terminal Examination" },
                { id: "pabson_finalterm", title: "PABSON Final Terminal Examination" }
            ];
        }
        return [];
    }

    async function showQuestionPaper(paper, button) {
        questionPaperList.querySelectorAll("button").forEach(item => {
            const selected = item === button;
            item.classList.toggle("is-active", selected);
            item.setAttribute("aria-pressed", String(selected));
        });
        const requestId = ++activeNoteRequest;
        pastQuestionContent.replaceChildren();
        appendText(pastQuestionContent, "p", "Loading question paper...");
        const paperPath =
            `classes/class-${encodeURIComponent(grade)}/data/past-question-papers/${encodeURIComponent(subject)}/${encodeURIComponent(paper.id)}.md`;

        try {
            const markdown = await loadMarkdown(paperPath);
            if (requestId !== activeNoteRequest) return;
            pastQuestionContent.replaceChildren();
            if (!markdown) {
                appendText(pastQuestionContent, "h2", paper.title);
                appendText(pastQuestionContent, "p", "This question paper could not be found.");
                return;
            }

            renderMarkdown(markdown, pastQuestionContent);
            if (paper.solutionsId) {
                const solutionPath =
                    `classes/class-${encodeURIComponent(grade)}/data/past-question-papers/${encodeURIComponent(subject)}/${encodeURIComponent(paper.solutionsId)}.md`;
                addSolutionsToggle(pastQuestionContent, requestId, solutionPath);
            }
        } catch (error) {
            if (!(error instanceof Error) || requestId !== activeNoteRequest) return;
            pastQuestionContent.replaceChildren();
            appendText(pastQuestionContent, "h2", "Question paper could not be loaded");
            appendText(pastQuestionContent, "p", error.message);
        }
    }

    async function openPastQuestions() {
        resourceShell.hidden = true;
        resourceChoiceHeader.hidden = true;
        notesViewer.hidden = true;
        pastQuestionViewer.hidden = false;
        resourceMain?.classList.add("is-notes-open");
        document.title = `Class ${grade} ${title} Past Question Papers | RuskinBK`;
        pastQuestionViewer.setAttribute("aria-label", `Class ${grade} ${title} past question papers`);
        pastQuestionGrade.textContent = grade === "10" ? "SEE Class 10" : `Class ${grade}`;
        pastQuestionSubject.textContent = title;
        pastQuestionBack.href =
            `resource.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}`;
        pastQuestionNotesLink.href =
            `resource.html?class=${encodeURIComponent(grade)}&subject=${encodeURIComponent(subject)}&resource=notes`;
        questionPaperList.replaceChildren();
        pastQuestionContent.replaceChildren();
        pastQuestionBack.focus();

        const papers = getQuestionPapers();
        if (!papers.length) {
            appendText(pastQuestionContent, "h2", "Past Question Papers");
            appendText(pastQuestionContent, "p", `No question papers are available for Class ${grade} ${title} yet.`);
            return;
        }

        papers.forEach((paper, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "question-paper-option";
            button.textContent = paper.title;
            button.setAttribute("aria-pressed", "false");
            button.addEventListener("click", () => void showQuestionPaper(paper, button));
            questionPaperList.appendChild(button);
            if (index === 0) void showQuestionPaper(paper, button);
        });
    }

    document.querySelectorAll("[data-resource-type]").forEach(button => {
        button.addEventListener("click", async () => {
            if (button.dataset.resourceType === "notes") {
                await openNotes();
                return;
            }
            if (button.dataset.resourceType === "classroom-activities") {
                await openNotes("classroom-activities");
                return;
            }
            if (button.dataset.resourceType === "past-question-paper") {
                await openPastQuestions();
                return;
            }
            status.textContent = "This resource is not available yet.";
        });
    });

    if (params.get("resource") === "notes") {
        void openNotes();
    } else if (params.get("resource") === "classroom-activities") {
        void openNotes("classroom-activities");
    } else if (params.get("resource") === "past-question-paper") {
        void openPastQuestions();
    }
})();
