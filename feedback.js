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


// Close menu after clicking a link
document.querySelectorAll("#nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";

    });

});


// 3. Footer Year
document.getElementById("year").textContent = new Date().getFullYear();


// 4. Star Rating
const stars = document.querySelectorAll(".star");
const ratingText = document.getElementById("rating-text");

let selectedRating = 0;

const ratingLabels = {
    1: "Poor",
    2: "Average",
    3: "Good",
    4: "Very Good",
    5: "Excellent"
};

stars.forEach(function (star) {

    star.addEventListener("click", function () {

        selectedRating = Number(star.getAttribute("data-rating"));

        updateStars();

    });

});

function updateStars() {

    stars.forEach(function (star) {

        const rating = Number(star.getAttribute("data-rating"));

        if (rating <= selectedRating) {
            star.classList.add("selected");
        } else {
            star.classList.remove("selected");
        }

    });

    if (selectedRating > 0) {
        ratingText.textContent = ratingLabels[selectedRating];
    } else {
        ratingText.textContent = "Select your rating";
    }

}


// 5. Feedback Form Validation
const feedbackForm = document.getElementById("feedback-form");

feedbackForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const experience = document.getElementById("experience").value;
    const message = document.getElementById("message").value.trim();

    // Get error elements
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const serviceError = document.getElementById("service-error");
    const ratingError = document.getElementById("rating-error");
    const experienceError = document.getElementById("experience-error");
    const messageError = document.getElementById("message-error");
    const successMessage = document.getElementById("success-message");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    serviceError.textContent = "";
    ratingError.textContent = "";
    experienceError.textContent = "";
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

    // Service validation
    if (service === "") {
        serviceError.textContent = "Please select a service.";
        isValid = false;
    }

    // Rating validation
    if (selectedRating === 0) {
        ratingError.textContent = "Please select a star rating.";
        isValid = false;
    }

    // Experience validation
    if (experience === "") {
        experienceError.textContent = "Please select your experience.";
        isValid = false;
    }

    // Message validation
    if (message.length < 10) {
        messageError.textContent = "Feedback must contain at least 10 characters.";
        isValid = false;
    }

    // Final result
    if (isValid) {

        successMessage.textContent =
            "Thank you! Your feedback passed validation. This is a demo form.";

        feedbackForm.reset();

        // Reset star rating
        selectedRating = 0;
        updateStars();

    }

});