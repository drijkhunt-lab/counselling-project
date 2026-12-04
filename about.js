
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

        if (nav.classList.contains("show")) {
            menu.innerHTML = "✕";
        }
        else {
            menu.innerHTML = "☰";
        }

    });

    // CLOSE MENU AFTER CLICKING LINK
    let links = nav.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            nav.classList.remove("show");
            menu.innerHTML = "☰";

        });

    });

}


// AUTOMATIC FOOTER YEAR
let year = document.getElementById("year");

if (year) {
    year.innerHTML = new Date().getFullYear();
}


// COUNTER ANIMATION
let counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    counterStarted = true;

    counters.forEach(function (counter) {

        let target = Number(counter.getAttribute("data-target"));
        let count = 0;
        let increment = Math.max(1, Math.ceil(target / 100));

        let timer = setInterval(function () {

            count = count + increment;

            if (count >= target) {
                count = target;
                clearInterval(timer);
            }

            counter.innerHTML = count + "+";

        }, 20);

    });

}


// START COUNTER WHEN USER SCROLLS
window.addEventListener("scroll", function () {

    let stats = document.querySelector(".stats-section");

    if (!stats) return;

    let position = stats.getBoundingClientRect().top;

    if (position < window.innerHeight) {
        startCounter();
    }

});
