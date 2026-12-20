const grid = document.getElementById('grid');

function getGridAsString() {
    let gridString = '';

    grid.querySelectorAll('.letter').forEach(cell => {
        gridString += cell.textContent;
    });

    return gridString;
}

export default function updateColors(correct) {
    const gridString = getGridAsString();
    const size = Math.sqrt(gridString.length);
    const cells = [...grid.children];

    let c = 0;

    const rowRemaining = Array.from({ length: size }, () => new Map());
    const colRemaining = Array.from({ length: size }, () => new Map());

    // Helper to add or subtract letter counts
    function changeCount(map, letter, amount) {
        map.set(letter, (map.get(letter) || 0) + amount);
    }

    // Clear existing classes and reset draggable state
    cells.forEach(cell => {
        cell.classList.remove('correct', 'almost');
        cell.draggable = true;
    });

    // Build counts from the correct answer
    for (let i = 0; i < correct.length; i++) {
        const row = Math.floor(i / size);
        const col = i % size;

        changeCount(rowRemaining[row], correct[i], 1);
        changeCount(colRemaining[col], correct[i], 1);
    }

    // Pass 1: Exact matches
    for (let i = 0; i < gridString.length; i++) {
        if (gridString[i] === correct[i]) {
            const row = Math.floor(i / size);
            const col = i % size;

            cells[i].classList.add('correct');
            cells[i].draggable = false;

            // Exact matches are already represented in both axes
            changeCount(rowRemaining[row], correct[i], -1);
            changeCount(colRemaining[col], correct[i], -1);

            c++;
        }
    }

    // Pass 2: Same row or column
    for (let i = 0; i < gridString.length; i++) {
        if (cells[i].classList.contains('correct')) continue;

        const row = Math.floor(i / size);
        const col = i % size;
        const letter = gridString[i];

        const rowAvailable = (rowRemaining[row].get(letter) || 0) > 0;
        const colAvailable = (colRemaining[col].get(letter) || 0) > 0;

        if (rowAvailable || colAvailable) {
            cells[i].classList.add('almost');

            // Consume each available match independently
            if (rowAvailable) {
                changeCount(rowRemaining[row], letter, -1);
            }

            if (colAvailable) {
                changeCount(colRemaining[col], letter, -1);
            }
        }
    }

    return c;
}