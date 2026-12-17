
/* =========================================
   LENIS SMOOTH SCROLL
========================================= */

const lenis = new Lenis({

    duration: 1.2,

    lerp: 0.085,

    smoothWheel: true,

    wheelMultiplier: 0.9,

    touchMultiplier: 1.5,

    anchors: true

});


function raf(time) {

    lenis.raf(time);

    requestAnimationFrame(raf);

}

requestAnimationFrame(raf);



/* =========================================
   NAVBAR BEHAVIOR
========================================= */

const navbar = document.getElementById("navbar");

const navMenu = document.querySelector(".nav-menu");

const navLinks = document.querySelectorAll(".nav-link");


let lastScroll = window.scrollY;

let isNavHovered = false;



/* NAVBAR SCROLL BEHAVIOR */

function updateNavbar() {

    const currentScroll = window.scrollY;


    // TOP OF PAGE

    if (currentScroll <= 50) {

        navbar.classList.remove("is-hidden");

        if (!isNavHovered) {

            navbar.classList.remove("is-solid");

        }

        lastScroll = currentScroll;

        return;

    }


    // SCROLL DOWN

    if (currentScroll > lastScroll && currentScroll > 100) {

        navbar.classList.add("is-hidden");

        navbar.classList.remove("is-solid");

    }


    // SCROLL UP

    else if (currentScroll < lastScroll) {

        navbar.classList.remove("is-hidden");

        navbar.classList.add("is-solid");

    }


    lastScroll = currentScroll;

}


window.addEventListener("scroll", updateNavbar, {
    passive: true
});



/* =========================================
   NAVBAR LINK HOVER
========================================= */

navMenu.addEventListener("mouseenter", () => {

    isNavHovered = true;

    navbar.classList.remove("is-hidden");

    navbar.classList.add("is-solid");

});


navMenu.addEventListener("mouseleave", () => {

    isNavHovered = false;

    if (window.scrollY <= 50) {

        navbar.classList.remove("is-solid");

    }

});



/* =========================================
   HERO SLIDER
========================================= */

const slides = document.querySelectorAll(".hero-slide");

const progressItems = document.querySelectorAll(".hero-progress-item");

const progressFills = document.querySelectorAll(".progress-fill");


const TOTAL_SLIDES = slides.length;

const SLIDE_DURATION = 6000;


let currentSlide = 0;

let slideStartTime = 0;

let animationFrame = null;

let isHeroPaused = false;

let pauseStartedAt = 0;



/* =========================================
   ACTIVATE SLIDE
========================================= */

function activateSlide(index) {

    currentSlide = index;

    slideStartTime = performance.now();


    // CANCEL PREVIOUS ANIMATION

    if (animationFrame) {

        cancelAnimationFrame(animationFrame);

    }


    // UPDATE SLIDE VISIBILITY

    slides.forEach((slide, i) => {

        slide.classList.toggle("active", i === index);

    });


    // RESET ALL PROGRESS BARS

    progressItems.forEach((item, i) => {

        item.classList.remove("active", "completed");

        if (i === index) {

            item.classList.add("active");

        }

        progressFills[i].style.width = "0%";

    });


    // START NEW ANIMATION

    if (!isHeroPaused && !document.hidden) {

        animateProgress();

    }

}



/* =========================================
   PROGRESS ANIMATION
========================================= */

function animateProgress() {

    if (isHeroPaused || document.hidden) return;


    const now = performance.now();

    const elapsed = now - slideStartTime;

    const progress = Math.min(
        elapsed / SLIDE_DURATION,
        1
    );


    // FILL ACTIVE PROGRESS BAR

    progressFills[currentSlide].style.width =
        `${progress * 100}%`;


    // WHEN FULL, RESET AND MOVE NEXT

    if (progress >= 1) {

        progressFills[currentSlide].style.width = "0%";

        const nextSlide =
            (currentSlide + 1) % TOTAL_SLIDES;

        activateSlide(nextSlide);

        return;

    }


    animationFrame = requestAnimationFrame(animateProgress);

}



/* =========================================
   PROGRESS BAR CLICK
========================================= */

progressItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        activateSlide(index);

    });

});



/* =========================================
   PAUSE HERO WHEN TAB IS HIDDEN
========================================= */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        if (!isHeroPaused) {

            isHeroPaused = true;

            pauseStartedAt = performance.now();

            cancelAnimationFrame(animationFrame);

        }

    } else {

        if (isHeroPaused) {

            isHeroPaused = false;

            slideStartTime +=
                performance.now() - pauseStartedAt;

            animateProgress();

        }

    }

});



/* =========================================
   INITIALIZE HERO
========================================= */

activateSlide(0);



/* =========================================
   REVEAL ON SCROLL
========================================= */

const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.15,

        rootMargin: "0px 0px -50px 0px"

    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});



/* =========================================
   NAVIGATION ACTIVE STATE
========================================= */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* =========================================
   OVERVIEW CAROUSEL
========================================= */

const overviewTrack = document.getElementById("overviewTrack");

const overviewCards = document.querySelectorAll(
    ".overview-card"
);

const overviewPrev = document.getElementById("overviewPrev");

const overviewNext = document.getElementById("overviewNext");

const overviewCurrentPage = document.getElementById(
    "overviewCurrentPage"
);

const overviewTotalPages = document.getElementById(
    "overviewTotalPages"
);


let overviewCurrentIndex = 0;

const overviewCardsPerPage = 2;

const overviewTotalPageCount = Math.ceil(
    overviewCards.length / overviewCardsPerPage
);



/* =========================================
   UPDATE CAROUSEL
========================================= */

function updateOverviewCarousel() {

    const targetCardIndex =
        overviewCurrentIndex * overviewCardsPerPage;

    const firstCard = overviewCards[0];

    const targetCard = overviewCards[targetCardIndex];

    if (!firstCard || !targetCard) return;


    const translateValue =
        targetCard.offsetLeft - firstCard.offsetLeft;


    overviewTrack.style.transform =
        `translateX(-${translateValue}px)`;


    // PAGE COUNTER

    overviewCurrentPage.textContent =
        String(overviewCurrentIndex + 1).padStart(2, "0");

    overviewTotalPages.textContent =
        String(overviewTotalPageCount).padStart(2, "0");


    // BUTTON STATES

    overviewPrev.disabled =
        overviewCurrentIndex === 0;

    overviewNext.disabled =
        overviewCurrentIndex === overviewTotalPageCount - 1;

}



/* =========================================
   NEXT PAGE
========================================= */

overviewNext.addEventListener("click", () => {

    if (
        overviewCurrentIndex <
        overviewTotalPageCount - 1
    ) {

        overviewCurrentIndex++;

        updateOverviewCarousel();

    }

});



/* =========================================
   PREVIOUS PAGE
========================================= */

overviewPrev.addEventListener("click", () => {

    if (overviewCurrentIndex > 0) {

        overviewCurrentIndex--;

        updateOverviewCarousel();

    }

});



/* =========================================
   RESIZE HANDLER
========================================= */

window.addEventListener("resize", () => {

    updateOverviewCarousel();

});



/* INITIALIZE */

updateOverviewCarousel();



/* =========================================
   OVERVIEW REVEAL ANIMATION
========================================= */

const overviewElements = document.querySelectorAll(
    ".overview-reveal"
);

const overviewObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


overviewElements.forEach((element) => {

    overviewObserver.observe(element);

});

/* ========================================
   AT A GLANCE REVEAL
======================================== */

const glancePanel = document.querySelector(".glance-panel");

if (glancePanel) {

    const glanceObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.2
        }
    );

    glanceObserver.observe(glancePanel);

}
/* ========================================
   OPERATING BUSINESSES TABS
======================================== */

const businessTabs = document.querySelectorAll(".business-tab");
const businessPanels = document.querySelectorAll(".business-panel");


/* TAB NAVIGATION */

businessTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const targetBusiness = tab.dataset.business;

        businessTabs.forEach((item) => {
            item.classList.remove("active");
        });

        businessPanels.forEach((panel) => {
            panel.classList.remove("active");
        });

        tab.classList.add("active");

        const targetPanel = document.getElementById(targetBusiness);

        if (targetPanel) {
            targetPanel.classList.add("active");
        }

    });

});


/* ========================================
   BUSINESS PAGINATION
======================================== */

businessPanels.forEach((panel) => {

    const pages = Array.from(
        panel.querySelectorAll(".business-page")
    );

    const prevButton = panel.querySelector(".business-prev");
    const nextButton = panel.querySelector(".business-next");

    const currentPageText = panel.querySelector(".current-page");
    const totalPagesText = panel.querySelector(".total-pages");

    let currentIndex = 0;
    let isAnimating = false;

    const totalPages = pages.length;

    totalPagesText.textContent =
        String(totalPages).padStart(2, "0");


    function updatePagination() {

        currentPageText.textContent =
            String(currentIndex + 1).padStart(2, "0");

        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex === totalPages - 1;

    }


    function changePage(direction) {

        if (isAnimating) return;

        const nextIndex = currentIndex + direction;

        if (nextIndex < 0 || nextIndex >= totalPages) return;

        isAnimating = true;

        const currentPage = pages[currentIndex];
        const nextPage = pages[nextIndex];

        // Remove previous animation classes
        pages.forEach((page) => {
            page.classList.remove(
                "enter-from-right",
                "enter-from-left",
                "exit-to-left",
                "exit-to-right"
            );
        });

        // Show the incoming page
        nextPage.style.visibility = "visible";
        nextPage.style.opacity = "1";
        nextPage.style.pointerEvents = "auto";

        // Set animation direction
        if (direction === 1) {

            currentPage.classList.add("exit-to-left");
            nextPage.classList.add("enter-from-right");

        } else {

            currentPage.classList.add("exit-to-right");
            nextPage.classList.add("enter-from-left");

        }

        // Update current index
        currentIndex = nextIndex;

        updatePagination();


        // Finish transition
        nextPage.addEventListener("animationend", function handleAnimation() {

            nextPage.removeEventListener("animationend", handleAnimation);

            currentPage.classList.remove("active");
            currentPage.classList.remove("exit-to-left", "exit-to-right");

            currentPage.style.visibility = "hidden";
            currentPage.style.opacity = "0";
            currentPage.style.pointerEvents = "none";

            nextPage.classList.add("active");
            nextPage.classList.remove("enter-from-right", "enter-from-left");

            isAnimating = false;

        });

    }


    // Previous
    prevButton.addEventListener("click", () => {
        changePage(-1);
    });


    // Next
    nextButton.addEventListener("click", () => {
        changePage(1);
    });


    updatePagination();

});

/* ========================================
   SUSTAINABILITY IMAGE REVEAL
======================================== */

const sustainabilityImages = document.querySelectorAll(
    ".sustainability-image"
);

const sustainabilityObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

sustainabilityImages.forEach((image) => {
    sustainabilityObserver.observe(image);
});


/* ========================================
   SUSTAINABILITY PARALLAX
======================================== */

const sustainabilityGallery = document.querySelector(
    ".sustainability-gallery"
);

const parallaxImages = document.querySelectorAll(
    ".sustainability-image"
);

let sustainabilityTicking = false;

function updateSustainabilityParallax() {

    if (!sustainabilityGallery) return;

    const galleryRect = sustainabilityGallery.getBoundingClientRect();

    const viewportHeight = window.innerHeight;

    // Calculate gallery position relative to viewport
    const galleryProgress =
        (viewportHeight - galleryRect.top) /
        (viewportHeight + galleryRect.height);

    parallaxImages.forEach((image) => {

        const speed = Number(image.dataset.speed) || 0.15;

        // Different movement speed for every image
        const movement =
            (galleryProgress - 0.5) * 180 * speed * 5;

        image.style.setProperty(
            "--parallax-y",
            `${-movement}px`
        );

    });

    sustainabilityTicking = false;
}


function requestSustainabilityParallax() {

    if (!sustainabilityTicking) {

        window.requestAnimationFrame(
            updateSustainabilityParallax
        );

        sustainabilityTicking = true;

    }

}


window.addEventListener(
    "scroll",
    requestSustainabilityParallax,
    { passive: true }
);

window.addEventListener(
    "resize",
    requestSustainabilityParallax
);

updateSustainabilityParallax();

/* ================================
   NEWS SCROLL REVEAL
================================ */

const newsCards = document.querySelectorAll(".news-card");

const newsObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

newsCards.forEach((card) => {
    newsObserver.observe(card);
});


/* =====================================
   CLOSING STATEMENT REVEAL
===================================== */

const closingCards = document.querySelectorAll(".closing-card");

const closingObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("closing-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

closingCards.forEach((card) => {
    card.classList.add("closing-reveal");
    closingObserver.observe(card);
});


/* =====================================
   INTERACTIVE FOOTER GRADIENT
===================================== */

const mainFooter = document.querySelector(".main-footer");

if (mainFooter) {

    let footerAnimationFrame = null;

    mainFooter.addEventListener("pointermove", (event) => {

        if (footerAnimationFrame) {
            cancelAnimationFrame(footerAnimationFrame);
        }

        footerAnimationFrame = requestAnimationFrame(() => {

            const rect = mainFooter.getBoundingClientRect();

            const mouseX = event.clientX - rect.left;
            const mouseY = event.clientY - rect.top;

            mainFooter.style.setProperty(
                "--mouse-x",
                `${mouseX}px`
            );

            mainFooter.style.setProperty(
                "--mouse-y",
                `${mouseY}px`
            );

            mainFooter.classList.add("footer-glow-active");

            footerAnimationFrame = null;
        });

    });

    mainFooter.addEventListener("pointerleave", () => {
        mainFooter.classList.remove("footer-glow-active");
    });

}
/* SCROLL PROGRESS BAR */

const progressBar = document.querySelector(".scroll-progress-bar");

let progressTicking = false;

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? scrollTop / scrollHeight
        : 0;

    progressBar.style.transform = `scaleX(${progress})`;

    progressTicking = false;
}

function requestScrollProgress() {
    if (!progressTicking) {
        requestAnimationFrame(updateScrollProgress);
        progressTicking = true;
    }
}

window.addEventListener("scroll", requestScrollProgress, { passive: true });
window.addEventListener("resize", requestScrollProgress);

updateScrollProgress();


/* =========================================
   MOBILE NAVIGATION
========================================= */

const navToggle = document.getElementById("navToggle");

if (navToggle && navMenu && navbar) {

    function closeMobileMenu() {
        navbar.classList.remove("is-menu-open");

        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
    }

    // TOGGLE MENU
    navToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("is-menu-open");

        navToggle.setAttribute("aria-expanded", String(isOpen));

        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // CLOSE AFTER CLICKING A LINK
    navMenu.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    // CLOSE WITH ESCAPE
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    // CLOSE WHEN RESIZED TO DESKTOP
    window.addEventListener("resize", () => {

        if (window.innerWidth > 1024) {
            closeMobileMenu();
        }

    });

}
