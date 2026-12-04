
// PAGE LOADER
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loader").classList.add("hide");
    }, 1000);
});

// HAMBURGER MENU
const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");

if (menu && nav) {
    menu.addEventListener("click", function () {
        nav.classList.toggle("show");
        menu.textContent = nav.classList.contains("show") ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("show");
            menu.textContent = "☰";
        });
    });
}

// IMAGE SLIDER
const slides = document.querySelectorAll(".slide");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
    if (slides.length === 0) return;

    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
}

function startSlider() {
    clearInterval(sliderTimer);

    if (slides.length > 1) {
        sliderTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 4000);
    }
}

if (slides.length > 0) {
    showSlide(0);
    startSlider();
}

if (next) {
    next.addEventListener("click", function () {
        showSlide(currentSlide + 1);
        startSlider();
    });
}

if (prev) {
    prev.addEventListener("click", function () {
        showSlide(currentSlide - 1);
        startSlider();
    });
}

// FOOTER YEAR
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
