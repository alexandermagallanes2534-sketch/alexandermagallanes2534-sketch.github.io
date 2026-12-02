// 1. Mobile navigation
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Closes the mobile navigation menu and resets its accessibility labels.
function closeMenu() {
    navLinks.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
}

menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
        closeMenu();
        menuButton.focus();
    }
});

// 2. Dark and light theme toggle
const themeButton = document.getElementById("theme-toggle");
themeButton.addEventListener("click", function () {
    const lightModeIsOn = document.body.classList.toggle("light-theme");
    themeButton.textContent = lightModeIsOn ? "Dark mode" : "Light mode";
    themeButton.setAttribute("aria-pressed", String(lightModeIsOn));
});

// 3. Sample project data and project gallery
const projects = [
    {
        title: "Task Manager Application",
        description: "This concept focuses on organizing daily tasks. A user could add tasks, mark them as complete, and review items that still need attention.",
        technologies: "Java",
        category: "Sample Project"
    },
    {
        title: "Weather Dashboard",
        description: "This concept presents weather information in a clear dashboard. The layout could organize current conditions and forecast details so they are easy to read on different screen sizes.",
        technologies: "HTML, CSS, JavaScript",
        category: "Sample Project"
    },
    {
        title: "Network Security Analyzer",
        description: "This concept demonstrates how a beginner-level Python tool could examine sample network information and summarize basic observations that may deserve further review.",
        technologies: "Python",
        category: "Sample Project"
    }
];

// Convert the project data to JSON and back to demonstrate both JSON methods.
const projectJSON = JSON.stringify(projects);
const savedProjects = JSON.parse(projectJSON);

// Creates one project card using information from a project object.
function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const tag = document.createElement("span");
    tag.className = "project-tag";
    tag.textContent = project.category;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const technologies = document.createElement("p");
    technologies.className = "project-tech";
    technologies.textContent = project.technologies;

    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(technologies);
    return card;
}

// Loops through the project list and adds each card to the gallery.
function displayProjects(projectList) {
    const gallery = document.getElementById("project-gallery");
    gallery.innerHTML = "";

    projectList.forEach(function (project) {
        gallery.appendChild(createProjectCard(project));
    });
}

displayProjects(savedProjects);

// 4. Contact form validation and feedback
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Checks individual form fields and displays custom validation messages.
function validateField(field) {
    field.setCustomValidity("");

    if (field === nameInput && field.value.trim().length < 2) {
        field.setCustomValidity("Please enter a name with at least 2 characters.");
    } else if (field === messageInput && field.value.trim().length < 10) {
        field.setCustomValidity("Please enter a message with at least 10 characters.");
    }

    return field.checkValidity();
}

[nameInput, emailInput, messageInput].forEach(function (field) {
    field.addEventListener("input", function () {
        validateField(field);
        feedback.textContent = "";
        feedback.classList.remove("error");
    });
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fieldsAreValid = [nameInput, emailInput, messageInput].every(validateField);
    if (!fieldsAreValid || !contactForm.checkValidity()) {
        contactForm.reportValidity();
        feedback.textContent = "Please check the required fields and try again.";
        feedback.classList.add("error");
        return;
    }

    feedback.textContent = "Thanks! The form passed its validation. This demonstration does not send your message.";
    feedback.classList.remove("error");
    contactForm.reset();
});

// 5. Update the footer year
document.getElementById("current-year").textContent = new Date().getFullYear();
