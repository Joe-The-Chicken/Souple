const grid = document.getElementById('grid');

function getNums(cur, correct) {
    const size = Math.sqrt(cur.length);

    let c = 0;
    let a = 0;

    const rowRemaining = Array.from({ length: size }, () => new Map());
    const colRemaining = Array.from({ length: size }, () => new Map());

    // Helper to add or subtract letter counts
    function changeCount(map, letter, amount) {
        map.set(letter, (map.get(letter) || 0) + amount);
    }

    // Build counts from the correct answer
    for (let i = 0; i < correct.length; i++) {
        const row = Math.floor(i / size);
        const col = i % size;

        changeCount(rowRemaining[row], correct[i], 1);
        changeCount(colRemaining[col], correct[i], 1);
    }

    // Pass 1: Exact matches
    for (let i = 0; i < cur.length; i++) {
        if (correct[i] == cur[i]) {
            const row = Math.floor(i / size);
            const col = i % size;

            // Exact matches are already represented in both axes
            changeCount(rowRemaining[row], correct[i], -1);
            changeCount(colRemaining[col], correct[i], -1);

            c++;
        }
    }

    // Pass 2: Same row or column
    for (let i = 0; i < cur.length; i++) {
        if (correct[i] == cur[i]) continue;

        const row = Math.floor(i / size);
        const col = i % size;
        const letter = cur[i];

        const rowAvailable = (rowRemaining[row].get(letter) || 0) > 0;
        const colAvailable = (colRemaining[col].get(letter) || 0) > 0;

        if (rowAvailable || colAvailable) {
            a++

            // Consume each available match independently
            if (rowAvailable) {
                changeCount(rowRemaining[row], letter, -1);
            }

            if (colAvailable) {
                changeCount(colRemaining[col], letter, -1);
            }
        }
    }

    return {
        correct: c,
        almost: a
    };
}

function shuffleLetters(str, num = 4) {
    function attempt() {
        return str.split('').sort(() => Math.random() - 0.5).join('');
    }

    for(let i = 0; i < 100; i++) {
        const shuffled = attempt();
        const nums = getNums(shuffled, str);

        if(nums.correct == 4 && nums.almost <= 6) {
            return shuffled;
        }
    }

    shuffleLetters(str, num); // Retry if no valid shuffle found
}

export default function buildGrid(str, savedGrid = null) {
    const letters = savedGrid || shuffleLetters(str);

    grid.innerHTML = '';

    for(const l of letters.split('')) {
        const cell = document.createElement('div');
        cell.classList.add('letter');
        cell.textContent = l;
        cell.draggable = true;

        grid.appendChild(cell);
    }
}