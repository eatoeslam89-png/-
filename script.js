const menuIcon = document.querySelector(".menu-icon");
const navMenu = document.querySelector("nav ul");

menuIcon.addEventListener("click", () => {
    setTimeout(() => {
        navMenu.classList.toggle("active");
    }, 1000);
});