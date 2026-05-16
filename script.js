let box = document.querySelectorAll(".box");
let rstbtn = document.querySelector(".rstbtn");
let turnO = true;
let count=0;
let newbtn = document.querySelector(".new");
let msgcontent= document.querySelector(".msgcontent");
let msg= document.querySelector(".msg");
let play= document.querySelector(".play");

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];
box.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("clicked");
        if (turnO) {
            box.innerHTML = "O";
            box.style.color="#F6F3EB";
            turnO = false;
        }
        else {
            box.innerHTML = "X";
            box.style.color="#f5e6bb";
            turnO = true;
        }
        box.disabled=true;
        checkwinner();
    })
})
const boxenable=()=>{
    box.forEach((box) => {
        box.disabled=false;
        box.innerHTML="";
    });
}

const reset=()=>{
    turnO=true;
    count=0;
    boxenable();
}
const newb=()=>{
    play.classList.remove("hide");
    turnO=true;
    count=0;
    boxenable();
    msgcontent.classList.add("hide");
}

const boxdisable = () => {
    box.forEach((box) => {
        box.disabled=true;
    });
}
const showwinner=(winner)=>{
    msg.innerText=`Winner is ${winner}`;
    msgcontent.classList.remove("hide");
}
const checkwinner = () => {
    if (count == 0) {
        for (let pattern of winpatterns) {
            let a = box[pattern[0]].innerHTML;
            let b = box[pattern[1]].innerHTML;
            let c = box[pattern[2]].innerHTML;

            if (a != "" && b != "" && c != "") {
                if (a == b && b == c) {
                    console.log("winner");
                    showwinner(a);
                    play.classList.add("hide");
                    count = 1;
                }
            }
        }
    }
    if(count==1){
        boxdisable();
    }
}
rstbtn.addEventListener("click",reset);
newbtn.addEventListener("click",newb);
