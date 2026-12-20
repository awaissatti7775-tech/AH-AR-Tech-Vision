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


// =========================================
// HEADER WHATSAPP DROPDOWN (shows number on click)
// =========================================
const waToggle = document.getElementById("wa-toggle");
const waPop = document.getElementById("wa-pop");
if (waToggle && waPop) {
    const setWa = (open) => { waPop.hidden = !open; waToggle.setAttribute("aria-expanded", open); };
    waToggle.addEventListener("click", (e) => { e.stopPropagation(); setWa(waPop.hidden); });
    document.addEventListener("click", (e) => { if (!waPop.contains(e.target)) setWa(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setWa(false); });
}

// =========================================
// CONTACT FORM -> EMAIL (FormSubmit)
// =========================================
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const status = document.getElementById("form-status");
        const data = Object.fromEntries(new FormData(contactForm));
        if (data._honey) return;
        delete data._honey;
        data._subject = "Website message - AH & AR Tech Vision";
        data._template = "table";
        status.className = "form-status";
        status.textContent = "Sending...";
        try {
            const r = await fetch("https://formsubmit.co/ajax/arahtechvision@gmail.com", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(data)
            });
            if (!r.ok) throw new Error();
            contactForm.reset();
            status.className = "form-status ok";
            status.textContent = "Thank you! Your message has been sent. We will contact you soon.";
        } catch (err) {
            status.className = "form-status err";
            status.textContent = "Could not send. Please WhatsApp us on +92 339 4157775 or email arahtechvision@gmail.com.";
        }
    });
}
