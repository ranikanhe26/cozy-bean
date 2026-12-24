
// =========================================================
// THE COZY BEAN COFFEE HOUSE
// Professional Frontend JavaScript
// =========================================================


// =========================================================
// 1. DOM READY
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // -----------------------------------------------------
    // Current Year
    // -----------------------------------------------------

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // -----------------------------------------------------
    // Mobile Navigation
    // -----------------------------------------------------

    const menuToggle = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector(".mobile-nav");

    if (menuToggle && mobileNav) {

        menuToggle.addEventListener("click", () => {

            mobileNav.classList.toggle("open");

            const icon = menuToggle.querySelector("i");

            if (icon) {

                if (mobileNav.classList.contains("open")) {

                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");

                    menuToggle.setAttribute(
                        "aria-label",
                        "Close navigation menu"
                    );

                } else {

                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                }

            }

        });


        // Close mobile menu when link is clicked

        const mobileLinks =
            mobileNav.querySelectorAll("a");

        mobileLinks.forEach(link => {

            link.addEventListener("click", () => {

                mobileNav.classList.remove("open");

                const icon =
                    menuToggle.querySelector("i");

                if (icon) {

                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");

                }

            });

        });

    }


    // =====================================================
    // 2. ACTIVE NAVIGATION
    // =====================================================

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

    const allNavLinks =
        document.querySelectorAll(
            ".nav-links a, .mobile-nav a"
        );

    allNavLinks.forEach(link => {

        const href =
            link.getAttribute("href");

        if (!href) return;

        const linkPage =
            href.split("/")
                .pop()
                .toLowerCase();

        if (
            linkPage === currentPage ||
            (currentPage === "" && linkPage === "index.html")
        ) {

            link.classList.add("active");

        }

    });


    // =====================================================
    // 3. HEADER SCROLL EFFECT
    // =====================================================

    const header =
        document.querySelector(".site-header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();


    // =====================================================
    // 4. BACK TO TOP BUTTON
    // =====================================================

    const backToTop =
        document.querySelector(".back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            if (window.scrollY > 450) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();


        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================================
    // 5. SCROLL REVEAL ANIMATION
    // =====================================================

    const revealElements =
        document.querySelectorAll(
            ".reveal, .menu-card, .why-card, " +
            ".review-card, .gallery-item, " +
            ".offer-card, .visit-card"
        );


    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "revealed"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -50px 0px"
                }
            );


        revealElements.forEach(element => {

            element.classList.add("reveal-element");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    }


    // =====================================================
    // 6. BUTTON RIPPLE EFFECT
    // =====================================================

    const buttons =
        document.querySelectorAll(
            ".btn, .nav-book-btn, .mobile-book-btn"
        );

    buttons.forEach(button => {

        button.addEventListener("click", function (event) {

            const ripple =
                document.createElement("span");

            ripple.classList.add("ripple");

            const rect =
                this.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 650);

        });

    });


    // =====================================================
    // 7. SMOOTH INTERNAL LINKS
    // =====================================================

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );

    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight =
                document.querySelector(
                    ".site-header"
                )?.offsetHeight || 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                15;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    // =====================================================
    // 8. HERO IMAGE LOADING EFFECT
    // =====================================================

    const hero =
        document.querySelector(".hero");

    if (hero) {

        hero.classList.add("hero-loaded");

    }


    // =====================================================
    // 9. IMAGE LAZY LOADING
    // =====================================================

    const images =
        document.querySelectorAll(
            "img[data-src]"
        );

    if (
        "IntersectionObserver" in window &&
        images.length > 0
    ) {

        const imageObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            const image =
                                entry.target;

                            const source =
                                image.dataset.src;

                            if (source) {

                                image.src = source;

                            }

                            image.removeAttribute(
                                "data-src"
                            );

                            image.classList.add(
                                "loaded"
                            );

                            observer.unobserve(
                                image
                            );

                        }

                    });

                },
                {
                    rootMargin: "100px"
                }
            );


        images.forEach(image => {

            imageObserver.observe(image);

        });

    }


    // =====================================================
    // 10. GALLERY LIGHTBOX
    // =====================================================

    const galleryImages =
        document.querySelectorAll(
            ".gallery-item img"
        );

    if (galleryImages.length > 0) {

        createGalleryLightbox(galleryImages);

    }


    // // =====================================================
    // // 11. CONTACT FORM
    // // =====================================================

    // const contactForm =
    //     document.querySelector("#contactForm");

    // if (contactForm) {

    //     contactForm.addEventListener(
    //         "submit",
    //         event => {

    //             event.preventDefault();

    //             const name =
    //                 contactForm.querySelector(
    //                     '[name="name"]'
    //                 )?.value.trim();

    //             const email =
    //                 contactForm.querySelector(
    //                     '[name="email"]'
    //                 )?.value.trim();

    //             const message =
    //                 contactForm.querySelector(
    //                     '[name="message"]'
    //                 )?.value.trim();


    //             if (!name || !email || !message) {

    //                 showNotification(
    //                     "Please fill in all required fields.",
    //                     "error"
    //                 );

    //                 return;

    //             }


    //             showNotification(
    //                 "Thank you! Your message has been received.",
    //                 "success"
    //             );


    //             contactForm.reset();

    //         }
    //     );

    // }










/* ==========================================
   CONTACT FORM - SINGLE VALIDATION HANDLER
========================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName");
        const email = document.getElementById("contactEmail");
        const phone = document.getElementById("contactPhone");
        const subject = document.getElementById("contactSubject");
        const message = document.getElementById("contactMessage");

        // Required field validation
        const fields = [name, email, phone, subject, message];

        for (const field of fields) {
            if (!field.value.trim()) {
                showNotification(
                    "Please fill in all required fields.",
                    "error"
                );
                field.focus();
                return;
            }
        }

        // Name validation
        if (name.value.trim().length < 2) {
            showNotification(
                "Please enter a valid name.",
                "error"
            );
            name.focus();
            return;
        }

        // Email validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showNotification(
                "Please enter a valid email address.",
                "error"
            );
            email.focus();
            return;
        }

        // Indian mobile number validation
        const phonePattern =
            /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

        if (!phonePattern.test(phone.value.trim())) {
            showNotification(
                "Please enter a valid 10-digit mobile number.",
                "error"
            );
            phone.focus();
            return;
        }

        // Subject validation
        if (subject.value.trim().length < 3) {
            showNotification(
                "Subject must contain at least 3 characters.",
                "error"
            );
            subject.focus();
            return;
        }

        // Message validation
        if (message.value.trim().length < 10) {
            showNotification(
                "Message must contain at least 10 characters.",
                "error"
            );
            message.focus();
            return;
        }

        // Frontend validation complete.
        // Actual sending requires PHP backend.

        showNotification(
            "Your form is valid! Message sending will be enabled after PHP backend integration.",
            "success"
        );

    });

}



    // =====================================================
    // 12. BOOK TABLE BUTTONS
    // =====================================================

    const bookingButtons =
        document.querySelectorAll(
            '[href*="book"], [href*="visit"]'
        );

    bookingButtons.forEach(button => {

        button.addEventListener("click", () => {

            console.log(
                "Booking / Visit button clicked."
            );

        });

    });


    // =====================================================
    // 13. ESC KEY
    // =====================================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (mobileNav) {

                mobileNav.classList.remove("open");

            }

        }

    });


    // =====================================================
    // 14. PAGE LOADED
    // =====================================================

    document.body.classList.add("page-loaded");

    console.log(
        "☕ Welcome to The Cozy Bean Coffee House!"
    );

});


// =========================================================
// GALLERY LIGHTBOX FUNCTION
// =========================================================

function createGalleryLightbox(images) {

    const lightbox =
        document.createElement("div");

    lightbox.className =
        "gallery-lightbox";


    lightbox.innerHTML = `

        <button
            class="lightbox-close"
            aria-label="Close gallery">
            <i class="fa-solid fa-xmark"></i>
        </button>

        <button
            class="lightbox-prev"
            aria-label="Previous image">
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <img
            class="lightbox-image"
            src=""
            alt="Gallery image">

        <button
            class="lightbox-next"
            aria-label="Next image">
            <i class="fa-solid fa-chevron-right"></i>
        </button>

    `;


    document.body.appendChild(lightbox);


    const lightboxImage =
        lightbox.querySelector(
            ".lightbox-image"
        );

    const closeButton =
        lightbox.querySelector(
            ".lightbox-close"
        );

    const prevButton =
        lightbox.querySelector(
            ".lightbox-prev"
        );

    const nextButton =
        lightbox.querySelector(
            ".lightbox-next"
        );


    let currentIndex = 0;


    function openLightbox(index) {

        currentIndex = index;

        const image =
            images[currentIndex];

        if (!image) return;

        lightboxImage.src =
            image.src;

        lightboxImage.alt =
            image.alt || "Gallery image";

        lightbox.classList.add("active");

        document.body.style.overflow =
            "hidden";

    }


    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow =
            "";

    }


    function showPrevious() {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex =
                images.length - 1;

        }

        openLightbox(currentIndex);

    }


    function showNext() {

        currentIndex++;

        if (
            currentIndex >=
            images.length
        ) {

            currentIndex = 0;

        }

        openLightbox(currentIndex);

    }


    images.forEach((image, index) => {

        image.parentElement.addEventListener(
            "click",
            () => openLightbox(index)
        );

    });


    closeButton.addEventListener(
        "click",
        closeLightbox
    );


    prevButton.addEventListener(
        "click",
        showPrevious
    );


    nextButton.addEventListener(
        "click",
        showNext
    );


    lightbox.addEventListener(
        "click",
        event => {

            if (event.target === lightbox) {

                closeLightbox();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                !lightbox.classList.contains(
                    "active"
                )
            ) {
                return;
            }


            if (event.key === "Escape") {

                closeLightbox();

            }


            if (event.key === "ArrowLeft") {

                showPrevious();

            }


            if (event.key === "ArrowRight") {

                showNext();

            }

        }
    );

}


// =========================================================
// NOTIFICATION FUNCTION
// =========================================================

function showNotification(message, type = "success") {

    const oldNotification =
        document.querySelector(
            ".site-notification"
        );

    if (oldNotification) {

        oldNotification.remove();

    }


    const notification =
        document.createElement("div");

    notification.className =
        `site-notification ${type}`;


    const icon =
        type === "success"
            ? "fa-circle-check"
            : "fa-circle-exclamation";


    notification.innerHTML = `

        <i class="fa-solid ${icon}"></i>

        <span>${message}</span>

        <button aria-label="Close notification">
            <i class="fa-solid fa-xmark"></i>
        </button>

    `;


    document.body.appendChild(
        notification
    );


    requestAnimationFrame(() => {

        notification.classList.add(
            "show"
        );

    });


    const close =
        notification.querySelector(
            "button"
        );


    close.addEventListener(
        "click",
        () => {

            notification.classList.remove(
                "show"
            );

            setTimeout(() => {

                notification.remove();

            }, 300);

        }
    );


    setTimeout(() => {

        if (
            notification &&
            notification.parentElement
        ) {

            notification.classList.remove(
                "show"
            );

            setTimeout(() => {

                notification.remove();

            }, 300);

        }

    }, 4000);

}






// =====================================================
// THE COZY BEAN - COMMON SCRIPT
// =====================================================


// =====================================================
// MOBILE NAVIGATION
// =====================================================

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

if (menuToggle && mobileNav) {

    menuToggle.addEventListener("click", () => {

        mobileNav.classList.toggle("show");

        const isOpen =
            mobileNav.classList.contains("show");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });


    // Close mobile menu after clicking link

    const mobileLinks =
        mobileNav.querySelectorAll("a");

    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("show");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}



// =====================================================
// ACTIVE NAVIGATION
// =====================================================

const currentPage =
    window.location.pathname.split("/").pop() ||
    "index.html";


const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


navigationLinks.forEach(link => {

    const linkPage =
        link.getAttribute("href");

    if (linkPage === currentPage) {

        link.classList.add("active");

    }

});



// =====================================================
// NAVBAR SCROLL EFFECT
// =====================================================

const header =
    document.querySelector(".site-header");


window.addEventListener("scroll", () => {

    if (!header) return;


    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});



// =====================================================
// REVEAL ANIMATION
// =====================================================

const revealElements =
    document.querySelectorAll(".reveal");


function revealOnScroll() {

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;


        if (elementTop <
            windowHeight - 80) {

            element.classList.add("visible");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);


window.addEventListener(
    "load",
    revealOnScroll
);



// =====================================================
// BACK TO TOP
// =====================================================

const backToTop =
    document.querySelector(".back-to-top");


if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}



// =====================================================
// FOOTER YEAR
// =====================================================

const yearElement =
    document.querySelector(".current-year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}



// =====================================================
// GALLERY IMAGE LOAD EFFECT
// =====================================================

const galleryImages =
    document.querySelectorAll(
        ".gallery-item img"
    );


galleryImages.forEach(image => {

    image.addEventListener(
        "load",
        () => {

            image.classList.add(
                "loaded"
            );

        }
    );

});



// =====================================================
// CONSOLE MESSAGE
// =====================================================

console.log(
    "☕ Welcome to The Cozy Bean Coffee House!"
);







// =====================================================
// OFFERS PAGE - INTERACTION
// =====================================================

const offerButtons = document.querySelectorAll(".offer-card button");

offerButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".offer-card");

        if (!card) return;

        const title = card.querySelector("h2");

        if (title) {

            showNotification(
                "🎉 " + title.textContent.trim() +
                " selected! Please contact The Cozy Bean to complete your booking.",
                "success"
            );

        }

    });

});


// =====================================================
// COPY COUPON CODE
// =====================================================

const copyCoupon = document.getElementById("copyCoupon");
const couponCode = document.getElementById("couponCode");

if (copyCoupon && couponCode) {

    copyCoupon.addEventListener("click", async function () {

        const code = couponCode.textContent.trim();

        try {

            await navigator.clipboard.writeText(code);

            this.innerHTML =
                '<i class="fa-solid fa-check"></i> Copied!';

            showNotification(
                "🎉 Coupon " + code + " copied successfully!",
                "success"
            );

            setTimeout(() => {

                this.innerHTML =
                    '<i class="fa-regular fa-copy"></i> Copy Code';

            }, 1800);

        } catch (error) {

            showNotification(
                "Coupon Code: " + code,
                "success"
            );

        }

    });

}



/* =========================================================
   CONTACT PAGE - FORM INTERACTION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactFormElement =
        document.getElementById("contactForm");

    if (!contactFormElement) return;


    contactFormElement.addEventListener("submit", function (event) {

        event.preventDefault();


        const nameField =
            document.getElementById("contactName");

        const emailField =
            document.getElementById("contactEmail");

        const phoneField =
            document.getElementById("contactPhone");

        const subjectField =
            document.getElementById("contactSubject");

        const messageField =
            document.getElementById("contactMessage");


        const name =
            nameField.value.trim();

        const email =
            emailField.value.trim();

        const phone =
            phoneField.value.trim();

        const subject =
            subjectField.value.trim();

        const message =
            messageField.value.trim();


        if (
            !name ||
            !email ||
            !phone ||
            !subject ||
            !message
        ) {

            if (typeof showNotification === "function") {

                showNotification(
                    "Please fill in all required fields.",
                    "error"
                );

            } else {

                alert(
                    "Please fill in all required fields."
                );

            }

            return;
        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            if (typeof showNotification === "function") {

                showNotification(
                    "Please enter a valid email address.",
                    "error"
                );

            } else {

                alert(
                    "Please enter a valid email address."
                );

            }

            emailField.focus();

            return;
        }


        const submitButton =
            contactFormElement.querySelector(
                ".contact-submit-btn"
            );


        if (submitButton) {

            submitButton.disabled = true;

            submitButton.innerHTML = `
                <span>
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Sending Message...
                </span>
            `;

        }


        setTimeout(function () {

            if (typeof showNotification === "function") {

                showNotification(
                    "Thank you! Your message has been sent successfully.",
                    "success"
                );

            } else {

                alert(
                    "Thank You!\n\nYour message has been sent successfully."
                );

            }


            contactFormElement.reset();


            if (submitButton) {

                submitButton.disabled = false;

                submitButton.innerHTML = `
                    <span>
                        <i class="fa-solid fa-paper-plane"></i>
                        Send Message
                    </span>

                    <i class="fa-solid fa-arrow-right"></i>
                `;

            }

        }, 1000);

    });

});




/* =====================================================
   THE COZY BEAN - MENU JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* -------------------------------------------------
       MENU FILTER
    ------------------------------------------------- */

    const filterButtons =
        document.querySelectorAll(".menu-filter");

    const categories =
        document.querySelectorAll(".menu-category");


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter =
                button.dataset.filter;


            /* Active button */

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");


            /* Show / Hide categories */

            categories.forEach(category => {

                const categoryName =
                    category.dataset.category;


                if (
                    filter === "all" ||
                    filter === categoryName
                ) {

                    category.style.display = "";

                    category.classList.remove(
                        "filter-hidden"
                    );

                    setTimeout(() => {

                        category.classList.add(
                            "filter-visible"
                        );

                    }, 10);

                } else {

                    category.classList.remove(
                        "filter-visible"
                    );

                    category.classList.add(
                        "filter-hidden"
                    );

                    category.style.display = "none";

                }

            });


            /* Scroll to menu */

            const menuSection =
                document.querySelector(".menu-section");


            if (menuSection) {

                const header =
                    document.querySelector(".site-header");

                const headerHeight =
                    header?.offsetHeight || 0;


                const position =
                    menuSection.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight -
                    20;


                window.scrollTo({

                    top: position,
                    behavior: "smooth"

                });

            }

        });

    });


    /* -------------------------------------------------
       FOOD ITEM BUTTON
    ------------------------------------------------- */

    const foodButtons =
        document.querySelectorAll(".food-action");


    foodButtons.forEach(button => {

        button.addEventListener("click", () => {

            const original =
                button.innerHTML;


            button.innerHTML =
                '<i class="fa-solid fa-check"></i>';


            button.classList.add("added");


            setTimeout(() => {

                button.innerHTML =
                    original;

                button.classList.remove("added");

            }, 1200);

        });

    });

});






/* =====================================
   TABLE BOOKING FORM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) return;

    const bookingDate = document.getElementById("bookingDate");
    const bookingMessage = document.getElementById("bookingMessage");

    // Prevent selecting past dates
    const today = new Date();
    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    bookingDate.min = localDate;

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("bookingName");
        const phone = document.getElementById("bookingPhone");
        const time = document.getElementById("bookingTime");
        const guests = document.getElementById("bookingGuests");

        const phonePattern = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

        if (name.value.trim().length < 2) {
            bookingMessage.textContent = "Please enter a valid name.";
            name.focus();
            return;
        }

        if (!phonePattern.test(phone.value.trim())) {
            bookingMessage.textContent = "Please enter a valid Indian mobile number.";
            phone.focus();
            return;
        }

        if (bookingDate.value < localDate) {
            bookingMessage.textContent = "Please select today or a future date.";
            bookingDate.focus();
            return;
        }

        if (!time.value || !guests.value) {
            bookingMessage.textContent = "Please select booking time and number of guests.";
            return;
        }

        bookingMessage.textContent =
            "Your booking request is ready! Actual reservation confirmation will be available after PHP backend integration.";

        bookingMessage.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

});
