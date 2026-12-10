// MENU

function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}

function closeMenu() {
    document.getElementById("menu").classList.remove("show");
}

// LOGIN

function openLogin() {
    document.getElementById("loginModal").classList.add("active");
}

function closeLogin() {
    document.getElementById("loginModal").classList.remove("active");
}

document.getElementById("loginModal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeLogin();
    }
});

function login(e) {
    e.preventDefault();
    alert("Welcome to NONE!");
    closeLogin();
    e.target.reset();
}

// ANIMATED COUNTER

const counterSection = document.getElementById("counter");
const numbers = document.querySelectorAll(".count");

let started = false;

function runCounters() {

    const position = counterSection.getBoundingClientRect();

    if (position.top < window.innerHeight && !started) {

        started = true;

        numbers.forEach(number => {

            const target = Number(number.dataset.target);
            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 70));

            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                number.textContent = current + "+";

            }, 25);

        });

    }

}

window.addEventListener("scroll", runCounters);
window.addEventListener("load", runCounters);
let current = 0;

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {

    current = index;

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    slides[current].classList.add('active');
    dots[current].classList.add('active');
}
if (window.matchMedia("(max-width: 500px)").matches) {

    const products = document.querySelectorAll(".product");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active");
            }
        });

    }, {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0
    });

    products.forEach(product => {
        observer.observe(product);
    });

}
// الإضافة
function addProduct(btn) {
    btn.innerHTML = "✓";
    btn.style.background = "#a68a53";
    btn.style.color = "white";
}

// المفضلة
function favorite(btn) {
    btn.classList.toggle("liked");
    btn.innerHTML = btn.classList.contains("liked") ? "♥" : "♡";
}





/* إرسال الملاحظات */

document.getElementById("feedbackForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("feedbackName").value;

    document.getElementById("feedbackMessage").innerText =
        "شكراً " + name + "، تم تسجيل ملاحظتك بنجاح ✧";

    this.reset();

});

function sendExtraFeedback(event) {
    event.preventDefault();
    alert("Thank you for sharing your feedback!");
    event.target.reset();
}