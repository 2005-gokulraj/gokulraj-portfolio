const navbar = document.getElementById("navbar");

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(".nav-menu a");


/* ================= NAVBAR SCROLL ================= */

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 30) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    },
    { passive: true }
);


/* ================= MOBILE MENU ================= */

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navMenu.classList.contains("active")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

            document.body.style.overflow = "hidden";

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

            document.body.style.overflow = "";

        }

    });

}


/* ================= CLOSE MENU ================= */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (!navMenu || !menuBtn) return;

        navMenu.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

        document.body.style.overflow = "";

    });

});


/* ================= ESC KEY CLOSE ================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && navMenu.classList.contains("active")) {

        navMenu.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

        document.body.style.overflow = "";

    }

});