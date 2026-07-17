/*=========================================
    SKISince Main JavaScript
=========================================*/

"use strict";

/*=========================================
    Mobile Menu
=========================================*/

const menuButton = document.querySelector(".menu-button");
const navMenu = document.querySelector(".nav-menu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", (e) => {
        e.stopPropagation();
        navMenu.classList.toggle("active");
    });

    // Close menu when a nav link is clicked
    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && e.target !== menuButton) {
            navMenu.classList.remove("active");
        }
    });

}

/*=========================================
    Scroll To Top
    (button only exists on some pages, so
    every step here is guarded)
=========================================*/

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}

/*=========================================
    Experiment Card Builder
=========================================*/

function buildExperimentCard(experiment) {

    const image = experiment.image || "images/experiments/placeholder.svg";

    return `
    <article class="experiment-card">

        <div class="experiment-image">
            <img src="${image}" alt="${experiment.title}" loading="lazy">
        </div>

        <div class="experiment-content">

            <h3>${experiment.title}</h3>

            <p>${experiment.description}</p>

            <a href="${experiment.url}" class="experiment-button">
                تشغيل التجربة
            </a>

        </div>

    </article>
    `;

}

/*=========================================
    Render Experiments
    (reads from experimentsData in
    js/experiments-data.js)
=========================================*/

const allExperiments = (typeof experimentsData !== "undefined") ? experimentsData : [];

// Full grid - used on experiments.html
const experimentsContainer = document.getElementById("experimentsContainer");

if (experimentsContainer) {

    if (allExperiments.length > 0) {
        experimentsContainer.innerHTML = allExperiments.map(buildExperimentCard).join("");
    } else {
        experimentsContainer.innerHTML = `
        <p class="no-experiments">
            لا توجد تجارب متاحة حاليًا، تابعنا فالمزيد قادم قريبًا.
        </p>
        `;
    }

}

// Featured subset - used on index.html
const latestExperimentsContainer = document.getElementById("latestExperimentsContainer");

if (latestExperimentsContainer) {

    const featured = allExperiments.filter(experiment => experiment.featured);
    const toShow = (featured.length > 0 ? featured : allExperiments).slice(0, 3);

    if (toShow.length > 0) {
        latestExperimentsContainer.innerHTML = toShow.map(buildExperimentCard).join("");
    } else {
        latestExperimentsContainer.innerHTML = `
        <p class="no-experiments">
            سيتم إضافة التجارب العلمية هنا قريبًا.
        </p>
        `;
    }

}

/*=========================================
    Search Experiments
=========================================*/

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const value = this.value.trim().toLowerCase();
        const cards = document.querySelectorAll(".experiment-card");

        cards.forEach(card => {
            const text = card.innerText.toLowerCase();
            card.style.display = text.includes(value) ? "" : "none";
        });

    });

}

/*=========================================
    Scroll Animation
=========================================*/

const hiddenElements = document.querySelectorAll(
    ".about-card, .experiment-card, .feature-card, .faq-item, .stat-box"
);

hiddenElements.forEach(element => {
    element.classList.add("hidden");
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });

});

hiddenElements.forEach(element => {
    observer.observe(element);
});

/*=========================================
    Navbar Scroll
=========================================*/

const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });

}

/*=========================================
    Counter Animation (triggers on scroll into view)
=========================================*/

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {

    if (counter.dataset.animated) return;
    counter.dataset.animated = "true";

    const target = +counter.getAttribute("data-target");

    const updateCounter = () => {
        const current = +counter.innerText;
        const increment = Math.ceil(target / 100) || 1;
        if (current < target) {
            counter.innerText = Math.min(current + increment, target);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();

}

if (counters.length > 0) {

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.3 });

    counters.forEach(counter => counterObserver.observe(counter));

}

/*=========================================
    FAQ
=========================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    if (question) {

        question.addEventListener("click", () => {
            item.classList.toggle("active");
        });

    }

});
