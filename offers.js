// 1. Loader
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loader").classList.add("hide");
    }, 1000);
});


// 2. Mobile Navigation Toggle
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

// Close menu after clicking a navigation link
document.querySelectorAll("#nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";
    });
});


// 3. Footer Year
document.getElementById("year").textContent = new Date().getFullYear();


// 4. Course Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const offerCards = document.querySelectorAll(".offer-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected country
        const selectedCountry = button.getAttribute("data-filter");

        // Show or hide cards
        offerCards.forEach(function (card) {

            const cardCountry = card.getAttribute("data-country");

            if (selectedCountry === "all" || selectedCountry === cardCountry) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// 5. Enquire Now Button
const enquireButtons = document.querySelectorAll(".offer-btn");
const courseInput = document.getElementById("course");

enquireButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCourse = button.getAttribute("data-course");

        courseInput.value = selectedCourse;

    });

});


// 6. Form Validation
const offerForm = document.getElementById("offer-form");

offerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const country = document.getElementById("country").value;
    const course = document.getElementById("course").value.trim();
    const qualification = document.getElementById("qualification").value;
    const message = document.getElementById("message").value.trim();

    // Get error elements
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");
    const countryError = document.getElementById("country-error");
    const courseError = document.getElementById("course-error");
    const qualificationError = document.getElementById("qualification-error");
    const messageError = document.getElementById("message-error");
    const successMessage = document.getElementById("success-message");

    // Clear old messages
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    countryError.textContent = "";
    courseError.textContent = "";
    qualificationError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    if (name.length < 3) {
        nameError.textContent = "Please enter at least 3 characters.";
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

    // Country validation
    if (country === "") {
        countryError.textContent = "Please select a country.";
        isValid = false;
    }

    // Course validation
    if (course.length < 2) {
        courseError.textContent = "Please enter your preferred course.";
        isValid = false;
    }

    // Qualification validation
    if (qualification === "") {
        qualificationError.textContent = "Please select your qualification.";
        isValid = false;
    }

    // Message validation
    if (message.length < 10) {
        messageError.textContent = "Message must contain at least 10 characters.";
        isValid = false;
    }

    // If all inputs are valid
    if (isValid) {

        successMessage.textContent =
            "Your form passed validation! This is a demo enquiry only.";

        offerForm.reset();

    }

});
