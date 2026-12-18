
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

// Mobile Navigation Menu
menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");

    if (navMenu.classList.contains("show")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

// Close Menu After Clicking a Link
const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
        menuBtn.innerHTML = "☰";
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".hero-left, .hero-right, .bottom-section div"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Smooth Scroll
document.documentElement.style.scrollBehavior = "smooth";

// Profile Card Mouse Movement
const profileCard = document.querySelector(".profile-card");

if (profileCard) {
    profileCard.addEventListener("mousemove", (e) => {
        const rect = profileCard.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 8;
        const rotateX = ((y / rect.height) - 0.5) * -8;

        profileCard.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    profileCard.addEventListener("mouseleave", () => {
        profileCard.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
}

// Current Year
const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Siva. All Rights Reserved.`;
}
