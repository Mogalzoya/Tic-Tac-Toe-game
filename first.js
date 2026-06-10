let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");
let msgcontainer = document.querySelector(".msg-container");
let newbtn = document.querySelector("#new-btn");
let turn =true;

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]


boxes.forEach((box)=> {
    box.addEventListener("click",( ) => {
      if(turn){
        box.innerText = "x";
        turn=false;
      }
        else {
            box.innerText = "o";
            turn = true;
        }
      box.disabled = true;
    checker();
 } );
});


function disabled(){
boxes.forEach((boxs) => {
             boxs.disabled = true;
             
});}

const checker= () => {
  for(let pattern of winpatterns){
    if(boxes[pattern[0]].innerText != ""){
    if(boxes[pattern[0]].innerText === boxes[pattern[1]].innerText && 
       boxes[pattern[1]].innerText === boxes[pattern[2]].innerText){
        msg.innerText = `🎉 Winner is '${boxes[pattern[0]].innerText}'🏆`;
        msgcontainer.classList.remove("hide");
           disabled();
    }
  }}
}


function enabled(){
boxes.forEach((boxs) => {
       boxs.disabled = false;
       boxs.innerText = "";
       msgcontainer.classList.add("hide");
});}


newbtn.addEventListener("click",enabled);
resetbtn.addEventListener("click",enabled);