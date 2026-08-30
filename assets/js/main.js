const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".main-nav");
const navigationLinks = document.querySelectorAll(".main-nav a");
const currentYear = document.querySelector("#current-year");


function updateHeader() {
    if (window.scrollY > 16) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}


if (navToggle && navigation) {
    navToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        navToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });
}


navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation?.classList.remove("open");

        navToggle?.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});


if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}


window.addEventListener("scroll", updateHeader);

updateHeader();