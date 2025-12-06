// Smooth scroll for internal anchors (future use)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Fade-in animation on scroll
const faders = document.querySelectorAll(".fade");

const appear = () => {
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            el.classList.add("visible");
        }
    });
};

window.addEventListener("scroll", appear);
window.addEventListener("load", appear);
