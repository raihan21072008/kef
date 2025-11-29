function filterEvents(category, buttonElement) {
    const events = document.querySelectorAll(".event-card");
    const buttons = document.querySelectorAll(".filter-btn");

    // Update active button
    buttons.forEach((btn) => btn.classList.remove("active"));
    if (buttonElement) {
        buttonElement.classList.add("active");
    }

    // Filter events
    events.forEach((card) => {
        if (category === "all" || card.classList.contains(category)) {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.5s ease-in";
        } else {
            card.style.display = "none";
        }
    });
}

// Navbar scroll highlight
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (!nav) return;
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
        nav.style.background = "rgba(17, 17, 17, 0.98)";
    } else {
        nav.classList.remove("scrolled");
        nav.style.background = "rgba(17, 17, 17, 0.95)";
    }
});

// Membership form validation
const membershipForm = document.getElementById("membershipForm");
if (membershipForm) {
    membershipForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Membership form submitted successfully!");
        membershipForm.reset();
    });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Message sent successfully!");
        contactForm.reset();
    });
}

// Animated counters for impact section (trigger on scroll)
const animateCounters = () => {
    const counters = document.querySelectorAll(".impact-card h3");
    const impactSection = document.querySelector(".impact-grid");
    
    if (!impactSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                counters.forEach((counter) => {
                    const originalText = counter.getAttribute("data-original") || counter.innerText;
                    counter.setAttribute("data-original", originalText);
                    const target = +originalText.replace(/\D/g, "");
                    if (target === 0) return;
                    
                    counter.innerText = "0";
                    const step = Math.max(1, Math.ceil(target / 100));
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.innerText = current.toLocaleString();
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = originalText;
                        }
                    };
                    updateCounter();
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(impactSection);
};

// Initialize counter animation when DOM is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", animateCounters);
} else {
    animateCounters();
}

// 3D tilt effect on cards
const tiltCards = document.querySelectorAll(".card-3d, .icon-card, .partner-logo");
tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * 10;
        card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    });
});

