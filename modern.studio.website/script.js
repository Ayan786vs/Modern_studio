// Magnetic Buttons
const magneticElements = document.querySelectorAll(".btn");
magneticElements.forEach(el => {
    el.addEventListener("mousemove", function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        this.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0)`;
    });

    el.addEventListener("mouseleave", function () {
        this.style.transform = "translate3d(0, 0, 0)";
    });
});

// Parallax Effect for Video Backgrounds
window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    document.querySelectorAll(".video-bg").forEach(video => {
        const parent = video.closest(".bg-video-section");
        if (parent) {
            const offset = parent.offsetTop;
            const distance = scrolled - offset;
            video.style.transform = `translate3d(-50%, calc(-50% + ${distance * 0.2}px), 0)`;
        }
    });
});

// Existing functions
document.getElementById("year").textContent = new Date().getFullYear();

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryItems.forEach((item) => {
            const category = item.dataset.category;
            const show = selected === "all" || category === selected;
            item.style.display = show ? "block" : "none";
        });
    });
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));
