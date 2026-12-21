
export default function initDrag() {
    const grid = document.getElementById('grid');
    let draggedItem = null;
    let startX = 0;
    let startY = 0;
    let isDragging = false;

    grid.querySelectorAll('.letter').forEach(letter => {
        letter.draggable = false;
    });

    grid.addEventListener('pointerdown', (e) => {
        const target = e.target.closest('.letter');
        if (!target) return;

        draggedItem = target;
        isDragging = false;

        startX = e.clientX;
        startY = e.clientY;

        target.setPointerCapture(e.pointerId);
    });

    grid.addEventListener('pointermove', (e) => {
        if (!draggedItem) return;

        // Prevent accidental drags from tiny movements
        const distance = Math.hypot(
            e.clientX - startX,
            e.clientY - startY
        );

        if (!isDragging && distance < 5) return;

        isDragging = true;
        draggedItem.classList.add('dragging');

        // Find the letter currently underneath the pointer
        const target = document.elementFromPoint(
            e.clientX,
            e.clientY
        )?.closest('.letter');

        grid.querySelectorAll('.letter').forEach(el => {
            el.classList.toggle(
                'over',
                el === target && el !== draggedItem
            );
        });
    });

    grid.addEventListener('pointerup', (e) => {
        if (!draggedItem) return;

        if (isDragging) {
            const targetItem = document.elementFromPoint(
                e.clientX,
                e.clientY
            )?.closest('.letter');

            if (targetItem && targetItem !== draggedItem) {
                const placeholder = document.createElement('div');

                grid.insertBefore(placeholder, draggedItem);
                grid.insertBefore(draggedItem, targetItem);
                grid.insertBefore(targetItem, placeholder);
                grid.removeChild(placeholder);

                document.dispatchEvent(new Event("swap"));
            }
        }

        draggedItem.classList.remove('dragging');

        grid.querySelectorAll('.letter').forEach(el => {
            el.classList.remove('over');
        });

        draggedItem = null;
        isDragging = false;
    });

    grid.addEventListener('pointercancel', () => {
        if (!draggedItem) return;

        draggedItem.classList.remove('dragging');

        grid.querySelectorAll('.letter').forEach(el => {
            el.classList.remove('over');
        });

        draggedItem = null;
        isDragging = false;
    });
}