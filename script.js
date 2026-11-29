
// ============================
// PORTFOLIO SCROLL ANIMATIONS
// ============================

const sections = document.querySelectorAll(
    ".hero, .projects, .education-skills, .contact"
);

sections.forEach(section => {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

sections.forEach(section => {
    observer.observe(section);
});


// ============================
// SKILL HOVER EFFECT
// ============================

const skills = document.querySelectorAll(".skill-list span");

skills.forEach(skill => {
    skill.addEventListener("mouseenter", () => {
        skill.style.transform = "translateY(-5px)";
    });

    skill.addEventListener("mouseleave", () => {
        skill.style.transform = "translateY(0)";
    });
});


// ============================
// DYNAMIC COPYRIGHT YEAR
// ============================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} HARIS AKBAR. ALL RIGHTS RESERVED.`;
}
