// 1. Loader
window.addEventListener("load", function () {

    setTimeout(function () {
        document.getElementById("loader").classList.add("hide");
    }, 1000);

});


// 2. Mobile Navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }

});


// Close mobile menu after clicking a link
document.querySelectorAll("#nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";

    });

});


// 3. Footer Year
document.getElementById("year").textContent = new Date().getFullYear();


// 4. Contact Form Validation
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    // Get error elements
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");
    const successMessage = document.getElementById("success-message");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    if (name.length < 3) {
        nameError.textContent = "Name must contain at least 3 characters.";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Phone validation
    const phonePattern = /^[6-9][0-9]{9}$/;

    if (!phonePattern.test(phone)) {
        phoneError.textContent = "Enter a valid 10-digit Indian mobile number.";
        isValid = false;
    }

    // Subject validation
    if (subject === "") {
        subjectError.textContent = "Please select a subject.";
        isValid = false;
    }

    // Message validation
    if (message.length < 10) {
        messageError.textContent = "Message must contain at least 10 characters.";
        isValid = false;
    }

    // Final result
    if (isValid) {

        successMessage.textContent =
            "Your form passed validation! This is a demo message only.";

        contactForm.reset();

    }

});


// 5. FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const answer = question.nextElementSibling;
        const icon = question.querySelector("span");

        const isOpen = answer.style.maxHeight !== "";

        // Close all FAQ answers
        document.querySelectorAll(".faq-answer").forEach(function (item) {
            item.style.maxHeight = null;
        });

        document.querySelectorAll(".faq-question span").forEach(function (item) {
            item.textContent = "+";
        });

        // Open clicked answer if it was closed
        if (!isOpen) {
            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.textContent = "−";
        }

    });

});