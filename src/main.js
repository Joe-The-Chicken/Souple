import buildGrid from "./gridBuilder.js";
import { getTodayGrid } from "./grids.js";
import initDrag from "./detectDrag.js";
import updateColors from "./updateColors.js";
import {
    loadDailyProgress,
    saveDailyProgress,
    completeDailyGrid
} from "./daily.js";

let grid;
let progress;
let swaps;

function init() {
    progress = loadDailyProgress();

    grid = getTodayGrid();

    swaps = progress.curSwaps || 0;
    const s = document.getElementById("swaps");
    s.textContent = `SWAPS: ${swaps}`;

    // Use saved arrangement if one exists
    buildGrid(grid, progress.savedGrid);

    initDrag(update);

    updateStats();

    update();
}

function update() {
    const correct = updateColors(grid);

    const h1 = document.querySelector("h1");

    h1.style.setProperty(
        "--progress",
        `${(correct - 4) * 100 / (16 - 4)}%` // 4 is the guaranteed correct letters
    );

    // Save the current arrangement
    progress.savedGrid = getGridAsString();
    progress.curSwaps = swaps;
    saveDailyProgress(progress);

    if (correct === 16 && !progress.completed) {
        completeDailyGrid(progress);

        const data = JSON.parse(localStorage.getItem("dailyProgress")) || {};
        document.getElementById("currentStreak").textContent = data.streak || 0;
        document.getElementById("topStreak").textContent = data.longestStreak || 0;
    } else {
        if(correct < 16) requestAnimationFrame(update);
    }
}

function updateStats() {
    const data = JSON.parse(localStorage.getItem("dailyProgress")) || {};

    document.getElementById("currentStreak").textContent = data.streak || 0;
    document.getElementById("topStreak").textContent = data.longestStreak || 0;

    function updateCountdown() {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setHours(24, 0, 0, 0);

        const remaining = tomorrow - now;

        const hours = Math.floor(remaining / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        document.getElementById("countdown").textContent =
            `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function getGridAsString() {
    return [...document.querySelectorAll("#grid .letter")]
        .map(cell => cell.textContent)
        .join("");
}

init();

document.addEventListener("swap", () => {
    swaps++;
    const s = document.getElementById("swaps");
    s.textContent = `SWAPS: ${swaps}`;
});