let cell = document.querySelectorAll(".cell");
let resetbtn = document.querySelector(".reset");
const displayWinner = document.querySelector("#winnerDisplay");

const winningPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

let turnX = true;
let count = 0;

cell.forEach((box) =>{
    box.addEventListener('click', ()=>{
        
        if(turnX){
            box.innerHTML = "X";
            turnX = false;
        }else{
            box.innerHTML = "O";
            turnX = true;
        }
        count++;
        box.classList.add("disable")
        if(box.innerText == "X"){
            box.classList.add("x");
        }else{
            box.classList.add("o");
        }
        checkWinner()
    })
})

const disableBtn = ()=> {
    for(let cells of cell){
        cells.classList.add("disable");
    }
}
const enableBtn = ()=> {
    for(let cells of cell){
        cells.classList.remove("disable");
        cells.innerHTML = "";
        cells.classList.remove("o");
        cells.classList.remove("x");
    }
}

const resetGame = () => {
    turnX = true;
    displayWinner.innerHTML = "";
    enableBtn();
    count = 0;


}

const draw = () => {
    displayWinner.innerText = `DRAW`;
    displayWinner.classList.remove("hide");
}

const winner = (win) => {
    
    displayWinner.innerText = `Winner is ${win}`;
    displayWinner.classList.remove("hide");
    
}

const checkWinner = ()=> {
    for(let pattern of winningPattern){
        //console.log(pattern[0], pattern[1], pattern[2])
        //console.log(cell[pattern[0]].innerHTML, cell[pattern[1]].innerHTML, cell[pattern[2]].innerHTML)

        let pos1 = cell[pattern[0]].innerText;
        let pos2 = cell[pattern[1]].innerText;
        let pos3 = cell[pattern[2]].innerText;

        if(count == 9){
            draw();
        }
        if(pos1 != "" && pos2 !="" && pos3 != ""){
            if(pos1 == pos2 && pos2 == pos3){
               winner(pos1);
               disableBtn();
               
            }
        }
    }
}

resetbtn.addEventListener("click",resetGame);