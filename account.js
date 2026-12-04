
/* LOADER */

window.addEventListener("load", function () {
    document.getElementById("loader").classList.add("hide");
});

/* NAVBAR */

var menu = document.getElementById("menu-toggle");
var nav = document.getElementById("nav-links");

menu.addEventListener("click", function () {
    nav.classList.toggle("show");

    if (nav.classList.contains("show")) {
        menu.innerHTML = "✕";
    } else {
        menu.innerHTML = "☰";
    }
});

/* FOOTER YEAR */

document.getElementById("year").innerHTML =
    new Date().getFullYear();

/* FORM TABS */

var loginTab = document.getElementById("login-tab");
var registerTab = document.getElementById("register-tab");

var loginForm = document.getElementById("login-form");
var registerForm = document.getElementById("register-form");

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");
}

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

document.getElementById("go-register").addEventListener("click", function (e) {
    e.preventDefault();
    showRegister();
});

document.getElementById("go-login").addEventListener("click", function (e) {
    e.preventDefault();
    showLogin();
});

/* ERROR MESSAGE FUNCTION */

function showError(id, message) {
    document.getElementById(id).innerHTML = message;
}

function clearErrors() {
    document.querySelectorAll("small").forEach(function (item) {
        item.innerHTML = "";
    });

    document.getElementById("login-success").innerHTML = "";
    document.getElementById("register-success").innerHTML = "";
}

/* LOGIN VALIDATION */

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    var email = document.getElementById("login-email").value.trim();
    var password = document.getElementById("login-password").value;

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var valid = true;

    if (email === "") {
        showError("login-email-error", "Email is required");
        valid = false;
    } else if (!emailPattern.test(email)) {
        showError("login-email-error", "Enter a valid email");
        valid = false;
    }

    if (password === "") {
        showError("login-password-error", "Password is required");
        valid = false;
    }

    if (valid) {
        document.getElementById("login-success").innerHTML =
            "Login form validation successful! Demo only.";
    }
});

/* REGISTRATION VALIDATION */

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    var name = document.getElementById("reg-name").value.trim();
    var email = document.getElementById("reg-email").value.trim();
    var phone = document.getElementById("reg-phone").value.trim();
    var password = document.getElementById("reg-password").value;
    var confirmPassword = document.getElementById("confirm-password").value;

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phonePattern = /^[6-9][0-9]{9}$/;

    var valid = true;

    if (name.length < 3) {
        showError("reg-name-error", "Name must contain at least 3 characters");
        valid = false;
    }

    if (!emailPattern.test(email)) {
        showError("reg-email-error", "Enter a valid email address");
        valid = false;
    }

    if (!phonePattern.test(phone)) {
        showError("reg-phone-error", "Enter a valid 10 digit Indian mobile number");
        valid = false;
    }

    if (password.length < 8) {
        showError("reg-password-error", "Password must be at least 8 characters");
        valid = false;
    } else if (!/[A-Z]/.test(password) ||
               !/[a-z]/.test(password) ||
               !/[0-9]/.test(password)) {
        showError("reg-password-error",
            "Use uppercase, lowercase and a number");
        valid = false;
    }

    if (confirmPassword === "") {
        showError("confirm-password-error", "Confirm your password");
        valid = false;
    } else if (password !== confirmPassword) {
        showError("confirm-password-error", "Passwords do not match");
        valid = false;
    }

    if (valid) {
        document.getElementById("register-success").innerHTML =
            "Registration validation successful! Demo only.";

        registerForm.reset();
    }
});
