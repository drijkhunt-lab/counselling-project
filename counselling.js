
// PAGE LOADER
window.addEventListener("load", function () {

    setTimeout(function () {
        document.getElementById("loader").classList.add("hide");
    }, 1000);

});


// HAMBURGER MENU
let menu = document.getElementById("menu-toggle");
let nav = document.getElementById("nav-links");

if (menu && nav) {

    menu.addEventListener("click", function () {

        nav.classList.toggle("show");

        menu.innerHTML = nav.classList.contains("show") ? "✕" : "☰";

    });

    nav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            nav.classList.remove("show");
            menu.innerHTML = "☰";

        });

    });

}


// FOOTER YEAR
document.getElementById("year").innerHTML = new Date().getFullYear();


// FORM VALIDATION
let form = document.getElementById("counselling-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("fullname");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let qualification = document.getElementById("qualification");
    let country = document.getElementById("country");
    let course = document.getElementById("course");
    let studyTime = document.getElementById("study-time");
    let message = document.getElementById("message");

    let valid = true;

    // CLEAR OLD ERRORS
    document.querySelectorAll(".error").forEach(function (error) {
        error.innerHTML = "";
    });

    document.querySelectorAll(".invalid").forEach(function (field) {
        field.classList.remove("invalid");
    });

    document.getElementById("success-message").innerHTML = "";


    // NAME
    if (name.value.trim().length < 3) {

        document.getElementById("name-error").innerHTML =
            "Please enter at least 3 characters.";

        name.classList.add("invalid");
        valid = false;

    }


    // EMAIL
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {

        document.getElementById("email-error").innerHTML =
            "Please enter a valid email address.";

        email.classList.add("invalid");
        valid = false;

    }


    // PHONE
    let phonePattern = /^[6-9][0-9]{9}$/;

    if (!phonePattern.test(phone.value.trim())) {

        document.getElementById("phone-error").innerHTML =
            "Enter a valid 10-digit Indian mobile number.";

        phone.classList.add("invalid");
        valid = false;

    }


    // QUALIFICATION
    if (qualification.value === "") {

        document.getElementById("qualification-error").innerHTML =
            "Please select your qualification.";

        qualification.classList.add("invalid");
        valid = false;

    }


    // COUNTRY
    if (country.value === "") {

        document.getElementById("country-error").innerHTML =
            "Please select a country.";

        country.classList.add("invalid");
        valid = false;

    }


    // COURSE
    if (course.value === "") {

        document.getElementById("course-error").innerHTML =
            "Please select a course.";

        course.classList.add("invalid");
        valid = false;

    }


    // STUDY INTAKE
    if (studyTime.value === "") {

        document.getElementById("time-error").innerHTML =
            "Please select your preferred intake.";

        studyTime.classList.add("invalid");
        valid = false;

    }


    // MESSAGE
    if (message.value.trim().length < 10) {

        document.getElementById("message-error").innerHTML =
            "Please enter at least 10 characters.";

        message.classList.add("invalid");
        valid = false;

    }


    // SUCCESS
    if (valid) {

        document.getElementById("success-message").innerHTML =
            "Your form passed validation! Demo request only.";

        form.reset();

    }

});
