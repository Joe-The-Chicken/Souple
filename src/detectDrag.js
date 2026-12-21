
export default function initDrag() {
    const grid = document.getElementById('grid');
    let draggedItem = null;

    // COMPUTER
    grid.addEventListener('dragstart', (e) => {
        if (!e.target.classList.contains('letter')) return;
        draggedItem = e.target;
        e.target.classList.add('dragging');
    });

    grid.addEventListener('dragend', (e) => {
        if (!e.target.classList.contains('letter')) return;
        e.target.classList.remove('dragging');
        document.querySelectorAll('.letter').forEach(el => el.classList.remove('over'));
    });

    grid.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    grid.addEventListener('dragenter', (e) => {
        if (e.target.classList.contains('letter') && e.target !== draggedItem) {
            e.target.classList.add('over');
        }
    });

    grid.addEventListener('dragleave', (e) => {
        if (e.target.classList.contains('letter')) {
            e.target.classList.remove('over');
        }
    });

    grid.addEventListener('drop', (e) => {
        e.preventDefault();
        const targetItem = e.target;

        if (targetItem.classList.contains('letter') && targetItem !== draggedItem) {
            swapItems(draggedItem, targetItem);
        }
    });

    // MOBILE / POINTER
    let pointerItem = null;

    grid.addEventListener('pointerdown', (e) => {
        const target = e.target.closest('.letter');
        if (!target || e.pointerType === 'mouse') return;

        pointerItem = target;
        pointerItem.classList.add('dragging');
        pointerItem.setPointerCapture(e.pointerId);
    });

    grid.addEventListener('pointermove', (e) => {
        if (!pointerItem) return;

        const element = document.elementFromPoint(e.clientX, e.clientY);
        const target = element?.closest('.letter');

        document.querySelectorAll('.letter').forEach(el => {
            el.classList.toggle('over', el === target && el !== pointerItem);
        });
    });

    grid.addEventListener('pointerup', (e) => {
        if (!pointerItem) return;

        const element = document.elementFromPoint(e.clientX, e.clientY);
        const target = element?.closest('.letter');

        if (target && target !== pointerItem) {
            swapItems(pointerItem, target);
        }

        pointerItem.classList.remove('dragging');
        document.querySelectorAll('.letter').forEach(el => el.classList.remove('over'));

        pointerItem = null;
    });

    grid.addEventListener('pointercancel', () => {
        if (!pointerItem) return;

        pointerItem.classList.remove('dragging');
        document.querySelectorAll('.letter').forEach(el => el.classList.remove('over'));

        pointerItem = null;
    });

    // SHARED SWAP FUNCTION
    function swapItems(item1, item2) {
        if (!item1 || !item2 || item1 === item2) return;

        const next1 = item1.nextSibling;
        const next2 = item2.nextSibling;

        item1.parentNode.insertBefore(item1, next2);
        item2.parentNode.insertBefore(item2, next1);

        document.dispatchEvent(new Event("swap"));
    }
}
