import buildGrid from "./gridBuilder.js";
import {getRandGrid} from "./grids.js";
import initDrag from "./detectDrag.js";
import updateColors from "./updateColors.js";

let grid;
let startNum;

function init() {
    grid = getRandGrid();

    buildGrid(grid, null);
    initDrag();

    startNum = -1;
}

async function update() {
    const correct = updateColors(grid);

    if(startNum == -1) startNum = correct;

    const h1 = document.querySelector("h1");
    h1.style.setProperty("--progress", `${(correct - startNum)*100/(16 - startNum)}%`);

    if(correct == 25) {
        setTimeout(() => {
            document.getElementById('grid').classList.add("fade");
            setTimeout(() => {
                document.getElementById('grid').classList.remove("fade");
                init();
                update();
            }, 2000);
        }, 1000);
    } else {
        requestAnimationFrame(update);
    }
}

init();
update();