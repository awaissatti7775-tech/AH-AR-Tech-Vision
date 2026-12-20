// =========================================
// MOBILE MENU
// =========================================

const menuToggle = document.getElementById("menu-toggle");

const mainNav = document.getElementById("main-nav");


// Open / close mobile menu

menuToggle.addEventListener("click", function () {

    mainNav.classList.toggle("active");

});


// Close menu after clicking a link

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mainNav.classList.remove("active");

    });

});


// =========================================
// SCROLL ANIMATIONS
// =========================================

const animatedElements = document.querySelectorAll(
    ".about, .stats, .service-card, .project-card, .why-card, .contact"
);


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


animatedElements.forEach(function (element) {

    element.classList.add("animate");

    observer.observe(element);

});
// =========================================
// HERO IMAGE SLIDESHOW
// =========================================

const heroSlides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function showNextSlide() {

    heroSlides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= heroSlides.length) {
        currentSlide = 0;
    }

    heroSlides[currentSlide].classList.add("active");
}

if (heroSlides.length > 1) {

    setInterval(showNextSlide, 7000);

}