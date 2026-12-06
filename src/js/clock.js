
// clock.js

const clockEl = document.getElementById("navbar-clock");

function updateClock() {
    if (!clockEl) return;

    const now = new Date();

    clockEl.textContent = now.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

export function initializeClock() {
    updateClock();
    setInterval(updateClock, 1000);
}
