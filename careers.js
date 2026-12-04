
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


// APPLY NOW BUTTON
let applyButtons = document.querySelectorAll(".apply-btn");
let position = document.getElementById("position");

applyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let selectedJob = button.getAttribute("data-job");

        position.value = selectedJob;

        document.getElementById("application").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// FORM VALIDATION
let form = document.getElementById("career-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("fullname");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let qualification = document.getElementById("qualification");
    let message = document.getElementById("message");

    let valid = true;

    document.querySelectorAll(".error").forEach(function (error) {
        error.innerHTML = "";
    });

    document.querySelectorAll(".invalid").forEach(function (field) {
        field.classList.remove("invalid");
    });

    document.getElementById("success-message").innerHTML = "";


    // NAME VALIDATION
    if (name.value.trim().length < 3) {

        document.getElementById("name-error").innerHTML =
            "Please enter at least 3 characters.";

        name.classList.add("invalid");
        valid = false;

    }


    // EMAIL VALIDATION
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {

        document.getElementById("email-error").innerHTML =
            "Please enter a valid email address.";

        email.classList.add("invalid");
        valid = false;

    }


    // PHONE VALIDATION
    let phonePattern = /^[6-9][0-9]{9}$/;

    if (!phonePattern.test(phone.value.trim())) {

        document.getElementById("phone-error").innerHTML =
            "Enter a valid 10-digit Indian mobile number.";

        phone.classList.add("invalid");
        valid = false;

    }


    // POSITION VALIDATION
    if (position.value === "") {

        document.getElementById("position-error").innerHTML =
            "Please select a position.";

        position.classList.add("invalid");
        valid = false;

    }


    // QUALIFICATION VALIDATION
    if (qualification.value === "") {

        document.getElementById("qualification-error").innerHTML =
            "Please select your qualification.";

        qualification.classList.add("invalid");
        valid = false;

    }


    // MESSAGE VALIDATION
    if (message.value.trim().length < 10) {

        document.getElementById("message-error").innerHTML =
            "Please write at least 10 characters.";

        message.classList.add("invalid");
        valid = false;

    }


    // SUCCESS MESSAGE
    if (valid) {

        document.getElementById("success-message").innerHTML =
            "Your application passed validation! Demo submission only.";

        form.reset();

    }

});
