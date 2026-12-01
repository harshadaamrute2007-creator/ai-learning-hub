// AI LEARNING HUB - RESOURCE LIBRARY

document.addEventListener("DOMContentLoaded", function () {

    // Learning resources
    const resources = [
        {
            title: "Elements of AI",
            category: "AI",
            description: "An introductory course to understand Artificial Intelligence.",
            link: "https://www.elementsofai.com/"
        },
        {
            title: "IBM SkillsBuild",
            category: "AI",
            description: "Explore free AI learning courses and digital skills.",
            link: "https://skillsbuild.org/"
        },
        {
            title: "Python Official Tutorial",
            category: "Python",
            description: "Learn Python programming through official documentation.",
            link: "https://docs.python.org/3/tutorial/"
        },
        {
            title: "Kaggle Python",
            category: "Python",
            description: "Practise Python through beginner-friendly lessons.",
            link: "https://www.kaggle.com/learn/python"
        },
        {
            title: "Google Machine Learning Crash Course",
            category: "ML",
            description: "Learn machine learning concepts and practical techniques.",
            link: "https://developers.google.com/machine-learning/crash-course"
        },
        {
            title: "Kaggle Intro to Machine Learning",
            category: "ML",
            description: "Learn machine learning with practical exercises.",
            link: "https://www.kaggle.com/learn/intro-to-machine-learning"
        }
    ];

    // HTML elements
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const resourcesGrid = document.getElementById("resourcesGrid");
    const noResults = document.getElementById("noResults");

    // Check HTML connections
    if (!searchInput || !categoryFilter || !resourcesGrid || !noResults) {
        console.error("HTML elements are missing. Check their IDs.");
        return;
    }

    // Display resources
    function displayResources(list) {

        resourcesGrid.innerHTML = "";

        noResults.hidden = list.length > 0;

        list.forEach(resource => {

            const card = document.createElement("div");
            card.className = "resource-card";

            const category = document.createElement("span");
            category.className = "resource-category";
            category.textContent = resource.category;

            const title = document.createElement("h3");
            title.textContent = resource.title;

            const description = document.createElement("p");
            description.textContent = resource.description;

            const link = document.createElement("a");
            link.className = "resource-link";
            link.textContent = "Explore Resource →";
            link.href = resource.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(category, title, description, link);

            resourcesGrid.appendChild(card);
        });
    }

    // Search and filter
    function filterResources() {

        const searchText = searchInput.value.trim().toLowerCase();
        const selectedCategory = categoryFilter.value;

        const filtered = resources.filter(resource => {

            const text = (
                resource.title + " " + resource.description
            ).toLowerCase();

            const matchesSearch = text.includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                resource.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        displayResources(filtered);
    }

    // Event listeners
    searchInput.addEventListener("input", filterResources);
    categoryFilter.addEventListener("change", filterResources);

    // Initial display
    displayResources(resources);

    console.log("AI Learning Hub loaded successfully!");


// AI KNOWLEDGE QUIZ

const questions = [
    {
        question: "What does AI stand for?",
        options: [
            "Automated Internet",
            "Artificial Intelligence",
            "Advanced Information",
            "Automatic Integration"
        ],
        answer: 1
    },
    {
        question: "Which programming language is widely used in AI?",
        options: ["HTML", "CSS", "Python", "SQL"],
        answer: 2
    },
    {
        question: "What is Machine Learning?",
        options: [
            "A computer hardware component",
            "A method where computers learn from data",
            "A website designing tool",
            "An operating system"
        ],
        answer: 1
    },
    {
        question: "Which of these is an example of Generative AI?",
        options: [
            "A basic calculator",
            "A keyboard",
            "ChatGPT",
            "A file manager"
        ],
        answer: 2
    },
    {
        question: "What is a dataset in Machine Learning?",
        options: [
            "A collection of data",
            "A programming language",
            "A computer processor",
            "A web browser"
        ],
        answer: 0
    }
];

// Quiz elements
const questionCounter = document.getElementById("questionCounter");
const quizScore = document.getElementById("quizScore");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const startQuizBtn = document.getElementById("startQuizBtn");
const quizResult = document.getElementById("quizResult");
const quizProgressBar = document.getElementById("quizProgressBar");

// Quiz variables
let currentQuestion = 0;
let score = 0;

// Start or restart quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;

    quizResult.hidden = true;
    nextQuestionBtn.hidden = true;
    startQuizBtn.hidden = true;

    showQuestion();
}

// Display question
function showQuestion() {
    const current = questions[currentQuestion];

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    quizScore.textContent = `Score: ${score}`;

    questionText.textContent = current.question;

    quizProgressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answerOptions.innerHTML = "";
    quizFeedback.textContent = "";
    nextQuestionBtn.hidden = true;

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        answerOptions.appendChild(button);
    });
}

// Check selected answer
function checkAnswer(selectedIndex) {
    const current = questions[currentQuestion];
    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === current.answer) {
        score++;
        quizFeedback.textContent = "Correct! Great job.";
        quizFeedback.style.color = "#16834a";

        buttons[selectedIndex].classList.add("correct");

    } else {
        quizFeedback.textContent =
            "Not quite! The correct answer is: " +
            current.options[current.answer];

        quizFeedback.style.color = "#c03939";

        buttons[selectedIndex].classList.add("incorrect");
        buttons[current.answer].classList.add("correct");
    }

    quizScore.textContent = `Score: ${score}`;

    quizProgressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    nextQuestionBtn.hidden = false;
}

// Move to next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Display final result
function showResult() {
    questionText.textContent = "Quiz Completed!";
    answerOptions.innerHTML = "";
    quizFeedback.textContent = "";
    nextQuestionBtn.hidden = true;

    questionCounter.textContent = "Quiz Finished";

    quizProgressBar.style.width = "100%";

    let message = "";

    if (score === 5) {
        message = "Excellent! Perfect score!";
    } else if (score >= 3) {
        message = "Good work! Keep learning.";
    } else {
        message = "Keep practising. You can improve!";
    }

    quizResult.textContent =
        `Your final score: ${score}/${questions.length}. ${message}`;

    quizResult.hidden = false;
    startQuizBtn.textContent = "Try Again";
    startQuizBtn.hidden = false;
}

// Quiz event listeners
startQuizBtn.addEventListener("click", startQuiz);
nextQuestionBtn.addEventListener("click", nextQuestion);

console.log("AI Knowledge Quiz loaded successfully!");


// STUDENT DASHBOARD - PROGRESS TRACKING

const pathButtons = document.querySelectorAll(".complete-path-btn");

const totalPathsElement = document.getElementById("totalPaths");
const completedPathsElement = document.getElementById("completedPaths");
const overallProgressElement = document.getElementById("overallProgress");
const progressPercentageElement = document.getElementById("progressPercentage");
const overallProgressBar = document.getElementById("overallProgressBar");
const resetProgressBtn = document.getElementById("resetProgressBtn");
const dashboardMessage = document.getElementById("dashboardMessage");

// Load saved progress from browser storage
let completedLearningPaths = JSON.parse(
    localStorage.getItem("completedLearningPaths") || "[]"
);

// Update dashboard
function updateDashboard() {

    const total = pathButtons.length;
    const completed = completedLearningPaths.length;

    const percentage = Math.round((completed / total) * 100);

    totalPathsElement.textContent = total;
    completedPathsElement.textContent = completed;

    overallProgressElement.textContent = percentage + "%";
    progressPercentageElement.textContent = percentage + "%";

    overallProgressBar.style.width = percentage + "%";

    // Update individual buttons
    pathButtons.forEach(button => {

        const pathName = button.dataset.path;

        if (completedLearningPaths.includes(pathName)) {

            button.textContent = "✓ Completed";
            button.classList.add("completed");

        } else {

            button.textContent = "Mark as Completed";
            button.classList.remove("completed");

        }
    });

    // Save progress
    localStorage.setItem(
        "completedLearningPaths",
        JSON.stringify(completedLearningPaths)
    );

}

// Mark or unmark a learning path
pathButtons.forEach(button => {

    button.addEventListener("click", function () {

        const pathName = button.dataset.path;

        if (completedLearningPaths.includes(pathName)) {

            completedLearningPaths =
                completedLearningPaths.filter(path => path !== pathName);

            dashboardMessage.textContent =
                "Learning path marked as incomplete.";

        } else {

            completedLearningPaths.push(pathName);

            dashboardMessage.textContent =
                "Great work! Your progress has been saved.";

        }

        updateDashboard();

    });

});

// Reset all progress
resetProgressBtn.addEventListener("click", function () {

    const confirmReset = confirm(
        "Are you sure you want to reset your learning progress?"
    );

    if (confirmReset) {

        completedLearningPaths = [];

        updateDashboard();

        dashboardMessage.textContent =
            "Your learning progress has been reset.";

    }

});

// Display saved progress when page loads
updateDashboard();

console.log("Student Dashboard loaded successfully!");


// STUDENT PROFILE - PERSONALISATION

const profileForm = document.getElementById("profileForm");
const studentNameInput = document.getElementById("studentName");
const learningGoalInput = document.getElementById("learningGoal");
const skillLevelInput = document.getElementById("skillLevel");

const profileWelcome = document.getElementById("profileWelcome");
const profileMessage = document.getElementById("profileMessage");

// Load saved student profile
let studentProfile = JSON.parse(
    localStorage.getItem("studentProfile") || "null"
);

// Display saved profile
function displayProfile() {

    if (studentProfile) {

        studentNameInput.value = studentProfile.name;
        learningGoalInput.value = studentProfile.goal;
        skillLevelInput.value = studentProfile.level;

        profileWelcome.textContent =
            "Welcome, " + studentProfile.name + "!";

        document.querySelector(".profile-description").textContent =
            "Your goal: " + studentProfile.goal +
            " | Skill level: " + studentProfile.level;

    }

}

// Save profile
profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentNameInput.value.trim();
    const goal = learningGoalInput.value;
    const level = skillLevelInput.value;

    if (!name || !goal || !level) {

        profileMessage.textContent =
            "Please complete all profile fields.";

        return;

    }

    // Create student profile
    studentProfile = {
        name: name,
        goal: goal,
        level: level
    };

    // Save profile in browser
    localStorage.setItem(
        "studentProfile",
        JSON.stringify(studentProfile)
    );

    // Update welcome message
    displayProfile();

    profileMessage.textContent =
        "Your profile has been saved successfully!";

    console.log("Student profile saved successfully!");

});

// Display profile when website opens
displayProfile();

console.log("Student Profile loaded successfully!");

// AI PROJECT SHOWCASE - CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const showcaseCards = document.querySelectorAll(".showcase-card");
const noProjectsMessage = document.getElementById("noProjectsMessage");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;
        let visibleProjects = 0;

        // Update active filter button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter project cards
        showcaseCards.forEach(function(card) {

            const projectCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                card.style.display = "block";
                visibleProjects++;
            } else {
                card.style.display = "none";
            }

        });

        // Display message if no projects match
        noProjectsMessage.style.display =
            visibleProjects === 0 ? "block" : "none";

    });

});

console.log("AI Project Showcase loaded successfully!");

// LEARNING ANALYTICS - PROGRESS TRACKING

function updateLearningAnalytics() {

    // Read saved learning progress
    let completedPaths = JSON.parse(
        localStorage.getItem("completedLearningPaths") || "[]"
    );

    // Make sure the saved data is an array
    if (!Array.isArray(completedPaths)) {
        completedPaths = [];
    }

    const totalPaths = 3;
    const completedCount = Math.min(
        completedPaths.length,
        totalPaths
    );

    const progressPercentage = Math.round(
        (completedCount / totalPaths) * 100
    );

    // Update analytics statistics
    document.getElementById("analyticsTotal").textContent =
        totalPaths;

    document.getElementById("analyticsCompleted").textContent =
        completedCount;

    document.getElementById("analyticsPercent").textContent =
        progressPercentage + "%";

    // Update progress bar
    document.getElementById("analyticsProgressFill").style.width =
        progressPercentage + "%";

    document.getElementById("analyticsProgressText").textContent =
        "You have completed " + completedCount +
        " out of " + totalPaths + " learning paths.";

    // Load saved student profile
    let profile = JSON.parse(
        localStorage.getItem("studentProfile") || "null"
    );

    if (profile) {
        document.getElementById("analyticsGoal").textContent =
            profile.goal || "Not set";

        document.getElementById("analyticsLevel").textContent =
            profile.level || "Not set";
    } else {
        document.getElementById("analyticsGoal").textContent =
            "Not set";

        document.getElementById("analyticsLevel").textContent =
            "Not set";
    }

    console.log("Learning Analytics updated successfully!");
}

// Update analytics when the website loads
updateLearningAnalytics();

// ACHIEVEMENTS AND CERTIFICATES

const achievementRules = [
    {
        id: "firstStepBadge",
        required: 1
    },
    {
        id: "halfwayBadge",
        required: 2
    },
    {
        id: "masterBadge",
        required: 3
    }
];

function updateAchievements() {

    let completedPaths = JSON.parse(
        localStorage.getItem("completedLearningPaths") || "[]"
    );

    if (!Array.isArray(completedPaths)) {
        completedPaths = [];
    }

    const completedCount = Math.min(completedPaths.length, 3);

    // Unlock learning achievements
    achievementRules.forEach(function(rule) {

        const badge = document.getElementById(rule.id);
        const status = badge.querySelector(".achievement-status");

        if (completedCount >= rule.required) {
            badge.classList.add("unlocked");
            status.textContent = "Unlocked ✓";
        } else {
            badge.classList.remove("unlocked");
            status.textContent = "Locked";
        }

    });

    // Unlock quiz achievement using saved quiz score
    const quizBadge = document.getElementById("quizBadge");
    const quizStatus = quizBadge.querySelector(".achievement-status");

    const savedQuizScore = Number(
        localStorage.getItem("quizScore")
    );

    if (savedQuizScore === 5) {
        quizBadge.classList.add("unlocked");
        quizStatus.textContent = "Unlocked ✓";
    } else {
        quizBadge.classList.remove("unlocked");
        quizStatus.textContent = "Locked";
    }

    // Certificate availability
    const certificateButton =
        document.getElementById("viewCertificateBtn");

    const certificateStatus =
        document.getElementById("certificateStatus");

    if (completedCount === 3) {
        certificateButton.disabled = false;
        certificateStatus.textContent =
            "Congratulations! Your certificate is ready.";
    } else {
        certificateButton.disabled = true;
        certificateStatus.textContent =
            "Certificate locked — complete all learning paths first.";
    }

}

// Open certificate
document.getElementById("viewCertificateBtn")
    .addEventListener("click", function() {

        const profile = JSON.parse(
            localStorage.getItem("studentProfile") || "null"
        );

        const studentName = profile && profile.name
            ? profile.name
            : "Student";

        document.getElementById("certificateStudentName")
            .textContent = studentName;

        document.getElementById("certificateDate")
            .textContent = new Date().toLocaleDateString("en-IN");

        document.getElementById("certificateOverlay")
            .classList.add("show");

    });

// Print or save certificate as PDF
document.getElementById("printCertificateBtn")
    .addEventListener("click", function() {

        window.print();

    });

// Close certificate
document.getElementById("closeCertificateBtn")
    .addEventListener("click", function() {

        document.getElementById("certificateOverlay")
            .classList.remove("show");

    });

// Close preview when clicking outside certificate
document.getElementById("certificateOverlay")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            this.classList.remove("show");
        }

    });

// Initial achievement update
updateAchievements();

console.log("Achievement System loaded successfully!");

});