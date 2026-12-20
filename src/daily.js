
function getDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getYesterday() {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return getDateString(date);
}

export function loadDailyProgress() {
    const today = getDateString();

    let data = JSON.parse(localStorage.getItem("dailyProgress")) || {
        date: null,
        savedGrid: null,
        curSwaps: 0,
        completed: false,
        streak: 0,
        longestStreak: 0,
        lastCompletedDate: null
    };

    if(data.savedGrid.length == 16) data = {
        date: null,
        savedGrid: null,
        curSwaps: 0,
        completed: false,
        streak: 0,
        longestStreak: 0,
        lastCompletedDate: null
    }

    // New day: discard yesterday's unfinished grid
    if (data.date !== today) {
        if (
            data.lastCompletedDate !== today &&
            data.lastCompletedDate !== getYesterday()
        ) {
            data.streak = 0;
        }

        data.date = today;
        data.savedGrid = null;
        data.completed = false;
    }

    saveDailyProgress(data);
    return data;
}

export function saveDailyProgress(data) {
    localStorage.setItem("dailyProgress", JSON.stringify(data));
}

export function completeDailyGrid(data) {
    const today = getDateString();

    // Prevent completing the same daily puzzle twice
    if (data.completed) return;

    data.completed = true;
    data.lastCompletedDate = today;

    data.streak++;
    data.longestStreak = Math.max(
        data.streak,
        data.longestStreak
    );

    saveDailyProgress(data);
}
