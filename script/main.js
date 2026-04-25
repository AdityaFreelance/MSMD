document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const menuButton = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");
    const navItems = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = navItems
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);
    const form = document.getElementById("enquiry-form");
    const formNote = document.getElementById("form-note");

    const setHeaderState = () => {
        header.classList.toggle("scrolled", window.scrollY > 20);
    };

    const closeMenu = () => {
        menuButton.classList.remove("is-open");
        navLinks.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
    };

    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.classList.toggle("is-open");
        navLinks.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navItems.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    const setActiveLink = () => {
        const current = sections.reduce((active, section) => {
            const sectionTop = section.offsetTop - 130;
            return window.scrollY >= sectionTop ? section : active;
        }, sections[0]);

        navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
        });
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        form.reset();
        formNote.textContent = "Thank you. The school office will contact you shortly.";
        window.setTimeout(() => {
            formNote.textContent = "";
        }, 5000);
    });

    window.addEventListener("scroll", () => {
        setHeaderState();
        setActiveLink();
    }, { passive: true });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

    setHeaderState();
    setActiveLink();
});
