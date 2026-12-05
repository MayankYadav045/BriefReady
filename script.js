
const analyzeBtn = document.getElementById("analyzeBtn");
const requestInput = document.getElementById("requestInput");
const results = document.getElementById("results");

// Analyse button
analyzeBtn.addEventListener("click", analyzeRequest);

function analyzeRequest() {

    const request = requestInput.value.trim();

    if (request.length < 12) {
        alert("Please enter a valid project request!");
        return;
    }

    const text = request.toLowerCase();

    let confirmed = [];
    let unclear = [];
    let missing = [];

    // 1. CONFIRMED REQUIREMENTS

    const confirmedRules = [
        {
            name: "Website Development",
            pattern: /\bwebsite\b|\bweb site\b/
        },
        {
            name: "Product Pages",
            pattern: /\bproduct pages?\b/
        },
        {
            name: "Admin Panel",
            pattern: /\badmin panel\b|\badmin dashboard\b/
        },
        {
            name: "Login System",
            pattern: /\blogin\b|\blog ?in\b|\bsign ?in\b/
        },
        {
            name: "Registration System",
            pattern: /\bregistration\b|\bsign ?up\b|\bregister\b/
        },
        {
            name: "Payment Gateway",
            pattern: /\bpayment gateway\b|\bonline payment\b/
        },
        {
            name: "Contact Feature",
            pattern: /\bcontact us\b|\bcontact form\b/
        },
        {
            name: "Mobile Responsive Design",
            pattern: /\bresponsive\b|\bmobile[- ]friendly\b/
        },
        {
            name: "Search Functionality",
            pattern: /\bsearch\b/
        }
    ];

    confirmedRules.forEach(rule => {

        const match = request.match(rule.pattern);

        if (match) {
            confirmed.push({
                name: rule.name,
                evidence: match[0]
            });
        }

    });

    // 2. UNCLEAR REQUIREMENTS

    const unclearRules = [
        {
            word: "modern",
            message: "Design style is not clearly defined."
        },
        {
            word: "simple",
            message: "Meaning of simple is not specified."
        },
        {
            word: "quickly",
            message: "Exact delivery deadline is unclear."
        },
        {
            word: "asap",
            message: "Exact completion date is required."
        },
        {
            word: "user-friendly",
            message: "Expected user experience is unclear."
        },
        {
            word: "affordable",
            message: "Budget range needs clarification."
        }
    ];

    unclearRules.forEach(rule => {

        const pattern = new RegExp(
            rule.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            "i"
        );

        const match = request.match(pattern);

        if (match) {
            unclear.push({
                name: rule.message,
                evidence: match[0]
            });
        }

    });

    // 3. MISSING INFORMATION

    
// 3. IMPROVED MISSING INFORMATION DETECTION

const missingRules = [
    {
        name: "Project Deadline",
        provided: /\b(?:deadline|due date|delivery date|launch date)\s*(?:is|:)?\s*(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2}|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\w+\s+\d{1,2})/i
    },
    {
        name: "Project Budget",
        provided: /(?:₹|rs\.?|inr|\$|usd)\s?[\d,]+(?:\.\d{1,2})?/i
    },
    {
        name: "Target Audience",
        provided: /\b(?:target audience|target users|intended for|designed for)\s*(?:is|are|:)?\s*\w+/i
    },
    {
        name: "Number of Pages",
        provided: /\b\d+\s+(?:pages?|screens?)\b/i
    },
    {
        name: "Content Responsibility",
        provided: /\b(?:client will provide|we will provide|content will be provided by|provided by the client|provided by us)\b/i
    },
    {
        name: "Hosting and Domain",
        provided: /\b(?:hosted on|hosting provider is|domain name is|domain will be)\s+\S+/i
    },
    {
        name: "Approval Process",
        provided: /\b(?:approved by|approval from|final approval by|sign-off by)\s+[a-z][\w-]*/i
    },
    {
        name: "Project Completion Criteria",
        provided: /\b(?:acceptance criteria|definition of done|success criteria|done when)\s*(?:is|are|:)?\s*\w+/i
    }
];

missingRules.forEach(rule => {

    if (!rule.provided.test(request)) {
        missing.push(rule.name);
    }

});

    // 4. GENERATE CLIENT QUESTIONS

    
// 4. GENERATE PRIORITY-BASED CLIENT QUESTIONS

let questions = [];

const highPriority = [
    "Project Deadline",
    "Project Budget"
];

const mediumPriority = [
    "Target Audience",
    "Number of Pages",
    "Project Completion Criteria"
];

missing.forEach(item => {

    let priority = "LOW";

    if (highPriority.includes(item)) {
        priority = "HIGH";
    } 
    else if (mediumPriority.includes(item)) {
        priority = "MEDIUM";
    }

    questions.push({
        text: "What are the details regarding " + item + "?",
        priority: priority
    });

});

unclear.forEach(item => {

    questions.push({
        text: "Could you clarify the phrase '" +
              item.evidence + "'?",
        priority: "MEDIUM"
    });

});

if (questions.length === 0) {

    questions.push({
        text: "Can you confirm that all requirements are complete?",
        priority: "LOW"
    });

}

const priorityOrder = {
    HIGH: 1,
    MEDIUM: 2,
    LOW: 3
};

questions.sort((a, b) =>
    priorityOrder[a.priority] - priorityOrder[b.priority]
);


    // 5. DISPLAY RESULTS

    results.innerHTML = "";

    const report = document.createElement("div");
    report.className = "report";

    const heading = document.createElement("h2");
    heading.textContent = "Project Analysis Report";

    report.appendChild(heading);

    // Original request

    addSection(
        report,
        "Original Project Request",
        request
    );

    // Confirmed

    addListSection(
        report,
        "✓ Confirmed Requirements",
        confirmed.map(item =>
            item.name + " — Evidence: " + item.evidence
        )
    );

    // Unclear

    addListSection(
        report,
        "! Unclear Requirements",
        unclear.map(item =>
            item.name + " — Original phrase: " + item.evidence
        )
    );

    // Missing

    addListSection(
        report,
        "+ Missing Information",
        missing
    );

    // Editable project brief

    const briefHeading = document.createElement("h3");
    briefHeading.textContent = "Editable Project Brief";

    report.appendChild(briefHeading);

    const brief = document.createElement("textarea");
    brief.id = "editableBrief";
    brief.className = "generated-brief";

    brief.value =
        "PROJECT BRIEF\n\n" +
        "Original Request:\n" + request + "\n\n" +
        "CONFIRMED REQUIREMENTS:\n" +
        (confirmed.length
            ? confirmed.map(x => "- " + x.name).join("\n")
            : "- To be confirmed") +
        "\n\nUNCLEAR REQUIREMENTS:\n" +
        (unclear.length
            ? unclear.map(x => "- " + x.name).join("\n")
            : "- None detected") +
        "\n\nMISSING INFORMATION:\n" +
        (missing.length
            ? missing.map(x => "- " + x + ": To be confirmed").join("\n")
            : "- None detected");

    report.appendChild(brief);

    // Deliverables checklist

    const checklistHeading = document.createElement("h3");
    checklistHeading.textContent = "Deliverables Checklist";

    report.appendChild(checklistHeading);

    const checklist = document.createElement("div");

    if (confirmed.length === 0) {
        checklist.textContent =
            "No confirmed deliverables detected yet.";
    }

    confirmed.forEach(item => {

        const label = document.createElement("label");
        label.className = "check-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.textContent = item.name;

        label.append(checkbox, span);
        checklist.appendChild(label);

    });

    report.appendChild(checklist);

    // Client questions

    const questionHeading = document.createElement("h3");
    questionHeading.textContent = "Questions for Client";

    report.appendChild(questionHeading);

    const questionList = document.createElement("ol");

    if (questions.length === 0) {
        questions.push(
            "Can you confirm that all listed requirements are complete?"
        );
    }

   
questions.forEach(question => {

    const li = document.createElement("li");

    const priority = document.createElement("strong");
    priority.textContent = "[" + question.priority + "] ";

    if (question.priority === "HIGH") {
        priority.style.color = "#d64545";
    }
    else if (question.priority === "MEDIUM") {
        priority.style.color = "#d18a19";
    }
    else {
        priority.style.color = "#16864f";
    }

    const questionText = document.createElement("span");
    questionText.textContent = question.text;

    li.append(priority, questionText);

    questionList.appendChild(li);

});


    report.appendChild(questionList);

   
// COPY CLIENT QUESTIONS

const copyQuestionsButton = document.createElement("button");

copyQuestionsButton.textContent = "Copy Client Questions";
copyQuestionsButton.className = "main-btn";

copyQuestionsButton.style.marginLeft = "10px";

copyQuestionsButton.addEventListener("click", async () => {

    const questionText = questions.map((q, index) =>
        `${index + 1}. [${q.priority}] ${q.text}`
    ).join("\n");

    try {

        await navigator.clipboard.writeText(questionText);

        copyQuestionsButton.textContent = "Questions Copied!";

    } catch {

        alert("Clipboard access unavailable. Please copy manually.");

    }

});

report.appendChild(copyQuestionsButton);


// SAVE PROJECT BRIEF AS PDF

const pdfButton = document.createElement("button");

pdfButton.textContent = "Download PDF";
pdfButton.className = "main-btn";

pdfButton.style.marginLeft = "10px";

pdfButton.addEventListener("click", () => {
    window.print();
});

report.appendChild(pdfButton);


    results.appendChild(report);

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// Helper function: Add text section

function addSection(parent, title, content) {

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = content;

    parent.append(heading, paragraph);

}


// Helper function: Add list section

function addListSection(parent, title, items) {

    const heading = document.createElement("h3");
    heading.textContent = title;

    const list = document.createElement("ul");

    if (items.length === 0) {

        const li = document.createElement("li");
        li.textContent = "No items detected.";
        list.appendChild(li);

    } else {

        items.forEach(item => {

            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);

        });

    }

    parent.append(heading, list);

}
