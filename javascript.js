let containerDiv = document.getElementById("container");

function createGrid(gridValue){
    clearGrid();
    console.log("CREATING GRID: " +gridValue);
    for(let i=0; i<gridValue;i++){
    let row = document.createElement("div");
    row.setAttribute("id", ("row"+i));
    row.classList.add("row");
    containerDiv.appendChild(row);
    for(let j=0; j<gridValue;j++){
        let div = document.createElement("div");
        div.setAttribute("id", ("gridBox"+i+"_"+j));
        div.classList.add("gridBox");
        row.appendChild(div);
    } 
    }
    setListeners();
}

createGrid(16);


function clearGrid(){
    console.log("CLEARING GRID: ");
    while(containerDiv.firstChild){
        containerDiv.removeChild(containerDiv.firstChild);
    }
}

function setListeners() {



    const boxes = document.querySelectorAll(".gridBox");

    boxes.forEach((box)=> {

        box.addEventListener("mouseover", () =>{
            changeColor(box);

        })

        box.addEventListener("mouseleave", () =>{
            changeColorBack(box);

        })
    })

}

function changeColor(box){
    box.style.backgroundColor= generateRandomHex() ;

}
function changeColorBack(box){
    box.style.backgroundColor="white";

}

function generateRandomHex(){
    const digits = [0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f']

    let hexCode = "#";

    while( hexCode.length < 7 ) {
        hexCode +=digits[Math.round( Math.random() * digits.length)];
    }
    console.log("hex:" + hexCode);
    return hexCode;
}

const button = document.querySelector("#setAmountBtn");

button.addEventListener("click", () =>{
    
    let value = prompt("How many boxes per row/column");
    
    console.log("CLICKING " + value);
    createGrid(value);
})





