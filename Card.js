/*==========================================================
                WEDDING INVITATION V2
                COMPLETE SCRIPT (PARTS 1 - 4)
                By Prafull
==========================================================*/

/*==========================================================
                DOM ELEMENTS
==========================================================*/
const loader = document.getElementById("loader");
const header = document.getElementById("header");
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector(".nav-menu");
const cursor = document.querySelector(".cursor");
const cursorBlur = document.querySelector(".cursor-blur");
const topBtn = document.getElementById("topBtn");
const musicToggle = document.getElementById("music-toggle");
const bgMusic = document.getElementById("bgMusic");

/*==========================================================
                WINDOW LOAD & TRANSITIONS
==========================================================*/
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    setTimeout(() => {
        loader.style.display = "none";
    }, 700);
});

window.addEventListener("pageshow", () => {
    document.body.classList.add("fade");
});

/*==========================================================
                MOBILE MENU
==========================================================*/
menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Close menu after click
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

/*==========================================================
                STICKY & ACTIVE NAVBAR
==========================================================*/
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
    // Sticky Background
    if (window.scrollY > 80) {
        header.style.background = "rgba(255,255,255,.92)";
        header.style.backdropFilter = "blur(15px)";
        header.style.boxShadow = "0 8px 30px rgba(0,0,0,.08)";
        document.querySelectorAll(".nav-menu a").forEach(link => {
            link.style.color = "#222";
        });
        document.querySelector(".logo").style.color = "#222";
    } else {
        header.style.background = "transparent";
        header.style.boxShadow = "none";
        document.querySelectorAll(".nav-menu a").forEach(link => {
            link.style.color = "#fff";
        });
        document.querySelector(".logo").style.color = "#fff";
    }

    // Active Navigation Highlighting
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

/*==========================================================
                CUSTOM CURSOR & HOVER EFFECTS
==========================================================*/
window.addEventListener("mousemove", (e) => {
    if(cursor && cursorBlur) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        cursorBlur.style.left = e.clientX + "px";
        cursorBlur.style.top = e.clientY + "px";
    }
});

const hoverElements = document.querySelectorAll("a, button, .gallery-item, .person-card, .event-card");
hoverElements.forEach(item => {
    item.addEventListener("mouseenter", () => {
        if(cursor) {
            cursor.style.transform = "translate(-50%,-50%) scale(2)";
            cursor.style.background = "#C9A227";
        }
    });
    item.addEventListener("mouseleave", () => {
        if(cursor) {
            cursor.style.transform = "translate(-50%,-50%) scale(1)";
            cursor.style.background = "#C9A227";
        }
    });
});

/*==========================================================
                BACK TO TOP
==========================================================*/
window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/*==========================================================
                LIVE COUNTDOWN
==========================================================*/
const weddingDate = new Date("October 31, 2028 20:00:00").getTime();
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        if(days) days.textContent = "000";
        if(hours) hours.textContent = "00";
        if(minutes) minutes.textContent = "00";
        if(seconds) seconds.textContent = "00";
        return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    if(days) days.textContent = String(d).padStart(3, "0");
    if(hours) hours.textContent = String(h).padStart(2, "0");
    if(minutes) minutes.textContent = String(m).padStart(2, "0");
    if(seconds) seconds.textContent = String(s).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/*==========================================================
                MUSIC PLAYER & AUDIO CONTROL
==========================================================*/
let musicPlaying = false;

musicToggle.addEventListener("click", () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove("music-active");
        musicToggle.innerHTML = '<i class="ri-music-2-line"></i>';
    } else {
        bgMusic.play().catch(err => console.log("Audio play blocked by browser. Interaction required."));
        musicToggle.classList.add("music-active");
        musicToggle.innerHTML = '<i class="ri-volume-up-fill"></i>';
    }
    musicPlaying = !musicPlaying;
});

// Auto Pause Music on tab switch
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        bgMusic.pause();
    } else {
        if (musicPlaying) {
            bgMusic.play().catch(err => {});
        }
    }
});

/*==========================================================
                SCROLL REVEAL & FADE EFFECTS
==========================================================*/
const revealElements = document.querySelectorAll(
    ".section-heading, .person-card, .event-card, .gallery-item, .family-card, .timeline-item, .message-card, .time-box, .venue-info, .venue-map, .wish-card"
);

function revealOnScroll() {
    const trigger = window.innerHeight * 0.85;
    revealElements.forEach(item => {
        const top = item.getBoundingClientRect().top;
        if (top < trigger) {
            item.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Smooth Section Intersection Observer Fade
const fadeItems = document.querySelectorAll(".person-card, .event-card, .gallery-item, .family-card, .wish-card");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade");
        }
    });
}, { threshold: 0.2 });

fadeItems.forEach(item => {
    observer.observe(item);
});

/*==========================================================
                HERO & PARALLAX EFFECTS
==========================================================*/
const heroContent = document.querySelector(".hero-content");
const flowersContainer = document.querySelector(".flowers");
const hero = document.querySelector(".hero");
const heroTitle = document.querySelector(".hero-content h1");

if (heroTitle) {
    heroTitle.classList.add("fade");
}

window.addEventListener("scroll", () => {
    let value = window.scrollY;
    const scroll = window.pageYOffset;

    // Hero Floating Content
    if (heroContent) {
        heroContent.style.transform = `translateY(${value * 0.18}px)`;
    }

    // Flowers Parallax
    if (flowersContainer) {
        flowersContainer.style.transform = `translateY(${scroll * 0.2}px)`;
    }

    // Background Hero Parallax
    if (hero) {
        // FIXED: Changed undefined variable 'offset' to 'scroll'
        hero.style.backgroundPosition = `center ${scroll * 0.4}px`; 
    }
});

// Floating Flowers Initialization
const flowersArr = document.querySelectorAll(".flowers span");
flowersArr.forEach((flower, index) => {
    flower.style.animationDelay = `${index * 2}s`;
});

/*==========================================================
                GALLERY LIGHTBOX
==========================================================*/
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

if (lightbox) {
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            lightbox.classList.add("show");
            lightboxImage.src = img.src;
        });
    });

    lightboxClose.addEventListener("click", () => {
        lightbox.classList.remove("show");
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove("show");
        }
    });
}

/*==========================================================
                DARK MODE THEME
==========================================================*/
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
        } else {
            localStorage.setItem("theme", "light");
            themeToggle.innerHTML = '<i class="ri-moon-line"></i>';
        }
    });
}

/*==========================================================
                RSVP FORM & CONFETTI
==========================================================*/
const rsvpForm = document.getElementById("rsvpForm");

function createConfetti() {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.position = "fixed";
    piece.style.top = "-10px";
    piece.style.width = "10px";
    piece.style.height = "10px";
    piece.style.zIndex = "9999";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = ["#C9A227", "#FFD700", "#F4E4BC", "#FFFFFF"][Math.floor(Math.random() * 4)];
    piece.style.animation = "floatFlower 4s linear forwards";
    
    document.body.appendChild(piece);
    setTimeout(() => {
        piece.remove();
    }, 4000);
}

if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const submitButton = rsvpForm.querySelector("button");
        submitButton.innerHTML = "Sending...";
        submitButton.disabled = true;

        // Trigger Confetti Effect
        for (let i = 0; i < 80; i++) {
            setTimeout(createConfetti, i * 25);
        }

        setTimeout(() => {
            submitButton.innerHTML = "Confirmed ✓";
            submitButton.style.background = "#28a745";
            alert("Thank you! Your RSVP has been recorded.");
            rsvpForm.reset();

            setTimeout(() => {
                submitButton.innerHTML = "Confirm Attendance";
                submitButton.disabled = false;
                submitButton.style.background = "";
            }, 2500);
        }, 1500);
    });
}

/*==========================================================
                FLOATING HEARTS EFFECT
==========================================================*/
function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤";
    heart.className = "floating-heart";
    heart.style.position = "fixed";
    heart.style.bottom = "-20px";
    heart.style.zIndex = "999";
    heart.style.pointerEvents = "none";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.color = "var(--primary)";
    heart.style.opacity = Math.random() * 0.6 + 0.2;
    heart.style.animation = "floatFlower 6s linear forwards";
    
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 900);

/*==========================================================
                BUTTON INTERACTION EFFECTS
==========================================================*/
const buttons = document.querySelectorAll(".btn-primary, .btn-secondary");

buttons.forEach(button => {
    // Ripple Click Effect
    button.addEventListener("click", (e) => {
        const ripple = document.createElement("span");
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = size + "px";
        ripple.style.height = size + "px";
        ripple.style.left = e.clientX - rect.left - size / 2 + "px";
        ripple.style.top = e.clientY - rect.top - size / 2 + "px";
        ripple.classList.add("ripple");
        
        button.appendChild(ripple);
        setTimeout(() => {
            ripple.remove();
        }, 700);
    });

    // Hover Glow Coordinates
    button.addEventListener("mousemove", (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        button.style.setProperty("--x", x + "px");
        button.style.setProperty("--y", y + "px");
    });
});

/*==========================================================
                SMOOTH ANCHOR SCROLLING
==========================================================*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

/*==========================================================
                SCROLL PROGRESS BAR
==========================================================*/
const progressBar = document.createElement("div");
progressBar.id = "progress-bar";
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.background = "var(--primary)";
progressBar.style.zIndex = "9999";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = progress + "%";
});

/*==========================================================
                IMAGE PRELOADER
==========================================================*/
const preloadImages = document.querySelectorAll("img");
preloadImages.forEach(img => {
    const image = new Image();
    image.src = img.src;
});

/*==========================================================
                CONSOLE LOGS & SUCCESS
==========================================================*/
console.log(
    "%c❤ Wedding Invitation by Prafull ❤",
    "font-size:22px;color:#C9A227;font-weight:bold;"
);
console.log(
    "%cMade with HTML • CSS • JavaScript",
    "font-size:15px;color:#777;"
);
console.log(
    "Project Loaded Successfully"
);