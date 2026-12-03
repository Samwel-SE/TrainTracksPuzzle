
//js code here runs as soon as page is open, 
// wrap code that you want to run later in functions

const generatePuzzleButton = document.getElementById("generatePuzzleButton");

const horizontalTrackButton = document.getElementById("horizontalTrackButton");
const verticaltrackButton = document.getElementById("verticalTrackButton");





generatePuzzleButton.addEventListener("click", () => {

    const puzzleRows = document.getElementById("totalRows").valueAsNumber;
    const puzzleColumns = document.getElementById("totalColumns").valueAsNumber;

    generatePuzzle(puzzleRows, puzzleColumns);
});


function generatePuzzle(rows, columns){
    
    deleteOldPuzzle();
    
    const puzzleBox = document.getElementById("puzzleBox");
    
    puzzleBox.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    puzzleBox.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;

    for(let i=0; i< rows*columns; i++){
        cell = document.createElement("div")
        cell.style.border = "1px solid black";
        puzzleBox.appendChild(cell);
    }
}


function deleteOldPuzzle(){
    const puzzleBox = document.getElementById("puzzleBox");
    
    while(puzzleBox.hasChildNodes()){
        puzzleBox.removeChild(puzzleBox.firstChild);
    }
}