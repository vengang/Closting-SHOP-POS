
// navigation.js

const navLinks = document.querySelectorAll(".nav-link");
const pageTitle = document.getElementById("page-title");
const quickPosBtn = document.getElementById("quick-pos-btn");

const activeClasses = ["bg-blue-800", "text-white"];
const inactiveClasses = [
    "text-gray-600",
    "hover:bg-gray-100",
    "hover:text-gray-900"
];

function setActiveLink(targetLink) {
    navLinks.forEach((link) => {
        link.classList.remove(...activeClasses);
        link.classList.add(...inactiveClasses);
    });

    targetLink.classList.remove(...inactiveClasses);
    targetLink.classList.add(...activeClasses);

    if (pageTitle && targetLink.dataset.title) {
        pageTitle.textContent = targetLink.dataset.title;
    }
}

export function initializeNavigation() {

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            setActiveLink(link);
        });
    });

    quickPosBtn?.addEventListener("click", () => {
        const posLink = document.querySelector(
            '.nav-link[data-title="POS / Check Out"]'
        );

        if (posLink) {
            setActiveLink(posLink);
        }
    });

}
