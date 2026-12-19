const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

const sectionLinks = navLinks
    ? [...navLinks.querySelectorAll('a[href^="#"]')].map((link) => ({
        link,
        section: document.getElementById(link.hash.slice(1))
    })).filter(({ section }) => section)
    : [];

if (sectionLinks.length) {
    let updateScheduled = false;

    const updateActiveSection = () => {
        const marker = window.innerHeight * 0.35;
        let current = sectionLinks[0];

        sectionLinks.forEach((item) => {
            if (item.section.getBoundingClientRect().top <= marker) {
                current = item;
            }
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            current = sectionLinks[sectionLinks.length - 1];
        }

        sectionLinks.forEach(({ link }) => {
            const isActive = link === current.link;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const scheduleActiveSectionUpdate = () => {
        if (!updateScheduled) {
            updateScheduled = true;
            window.requestAnimationFrame(() => {
                updateActiveSection();
                updateScheduled = false;
            });
        }
    };

    window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveSectionUpdate);
    window.addEventListener("hashchange", scheduleActiveSectionUpdate);
    updateActiveSection();
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

const revealElements = document.querySelectorAll(
    ".hero-content, .portrait-wrap, .tech-strip, .content-section, .contact-section, .timeline-card, .experience-card, .skill-list span"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}
