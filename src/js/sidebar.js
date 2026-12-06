
// sidebar.js

const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("sidebar-backdrop");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelectorAll(".nav-link");

function closeSidebar() {
    sidebar?.classList.add("-translate-x-full");
    backdrop?.classList.add("hidden");
}

export function initializeSidebar() {

    menuToggle?.addEventListener("click", () => {
        sidebar?.classList.toggle("-translate-x-full");
        backdrop?.classList.toggle("hidden");
    });

    backdrop?.addEventListener("click", closeSidebar);

    navLinks.forEach((link) => {
        link.addEventListener("click", closeSidebar);
    });

}
