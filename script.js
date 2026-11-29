document.addEventListener("DOMContentLoaded", function () {

    // 1. SCROLL PROGRESS INDICATOR

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";

    document.body.appendChild(progressBar);

    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0%;
        background: linear-gradient(90deg, #7657FF, #B6A1FF);
        z-index: 9999;
        transition: width 0.1s linear;
    `;

    function updateScrollProgress() {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress);

    updateScrollProgress();


    // 2. SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(
        ".work, .about, .toolkit, .contact"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {

        revealElements.forEach(function (element) {

            element.style.opacity = "0";
            element.style.transform = "translateY(35px)";
            element.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";

        });

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    }


    // 3. INTERACTIVE HERO VISUAL

    const heroVisual = document.querySelector(".hero-visual");
    const visualText = document.querySelector(".visual-text");

    if (
        heroVisual &&
        visualText &&
        !prefersReducedMotion &&
        window.matchMedia("(pointer: fine)").matches
    ) {

        heroVisual.addEventListener("mousemove", function (event) {

            const bounds = heroVisual.getBoundingClientRect();

            const mouseX =
                event.clientX - bounds.left - bounds.width / 2;

            const mouseY =
                event.clientY - bounds.top - bounds.height / 2;

            visualText.style.transform =
                `translate(${mouseX * 0.04}px, ${mouseY * 0.04}px)`;

        });

        heroVisual.addEventListener("mouseleave", function () {

            visualText.style.transform = "translate(0, 0)";

        });

    }


    // 4. ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll(
        "#home, #work, #about, #toolkit, #contact"
    );

    const navigationLinks = document.querySelectorAll(
        ".nav-links a"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        navigationLinks.forEach(function (link) {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                "#" + entry.target.id
                            ) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

    }


    // 5. BACK TO TOP BUTTON

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";
    backToTop.innerHTML = "↑";
    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    backToTop.style.cssText = `
        position: fixed;
        right: 30px;
        bottom: 30px;
        width: 48px;
        height: 48px;
        border: 1px solid rgba(182, 161, 255, 0.4);
        border-radius: 50%;
        background: #7657FF;
        color: white;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transform: translateY(15px);
        transition: 0.3s ease;
        z-index: 1000;
    `;

    function updateBackToTop() {

        if (window.scrollY > 400) {

            backToTop.style.opacity = "1";
            backToTop.style.visibility = "visible";
            backToTop.style.transform = "translateY(0)";

        } else {

            backToTop.style.opacity = "0";
            backToTop.style.visibility = "hidden";
            backToTop.style.transform = "translateY(15px)";

        }

    }

    window.addEventListener("scroll", updateBackToTop);

    updateBackToTop();

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "instant" : "smooth"
        });

    });


    // 6. NAVIGATION ACTIVE LINK STYLING

    const activeLinkStyle = document.createElement("style");

    activeLinkStyle.textContent = `
        .nav-links a.active {
            color: #B6A1FF;
        }

        .back-to-top:hover {
            background: #5E3FE0;
            transform: translateY(-5px);
        }
    `;

    document.head.appendChild(activeLinkStyle);

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const mobileLinks = document.querySelectorAll(".nav-links a");

if (menuToggle && navLinks) {

    function closeMobileMenu() {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", closeMobileMenu);

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    window.addEventListener("resize", function () {

        if (window.innerWidth > 750) {
            closeMobileMenu();
        }

    });

}
const pageLoader = document.getElementById("pageLoader");

if (pageLoader) {

    function hidePageLoader() {
        pageLoader.classList.add("loader-hidden");
    }

    window.addEventListener("load", function () {
        setTimeout(hidePageLoader, 1300);
    });

    // Fallback in case the load event has already fired.
    if (document.readyState === "complete") {
        setTimeout(hidePageLoader, 1300);
    }

}
const animatedCards = document.querySelectorAll(
    ".project-card, .toolkit-card, .about-stat"
);

if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window
) {

    animatedCards.forEach(function (card) {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

    });

    const cardObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const cards = Array.from(animatedCards);
                    const cardIndex = cards.indexOf(entry.target);

                    entry.target.style.transitionDelay =
                        (cardIndex % 3) * 120 + "ms";

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    animatedCards.forEach(function (card) {
        cardObserver.observe(card);
    });

}

});
