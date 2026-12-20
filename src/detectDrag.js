export default function initDrag() {
    const grid = document.getElementById('grid');
    let draggedItem = null;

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
      e.preventDefault(); // Required to allow dropping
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
        // Swap the two DOM nodes using a temporary placeholder
        const placeholder = document.createElement('div');
        grid.insertBefore(placeholder, draggedItem);
        grid.insertBefore(draggedItem, targetItem);
        grid.insertBefore(targetItem, placeholder);
        grid.removeChild(placeholder);

        document.dispatchEvent(new Event("swap"));
      }
    });
}