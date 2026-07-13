let f;
let c;
let inputData = document.getElementById("input")
let radioToF = document.getElementById("cTOf")
let radioToC = document.getElementById("fTOc")
let warn = document.getElementById("warn")



function CtoF(c){

     let dataofF = (c*9/5) + 32
     return dataofF;

}

function FtoC(f){

     let dataofC = (f-32) * 5/9
     return dataofC;

}

document.getElementById("btn").onclick = function(){

     let data = inputData.value
     data = Number(data)

     
     if(isNaN(data)){
          warn.textContent = "PLEASE ENTER VALID VALUE "
     }

     else if (radioToF.checked){

          warn.textContent = CtoF(data)

     }

     else if (radioToC.checked){

          warn.textContent = FtoC(data)

     }

     else {

          warn.textContent = "ENTER SOMETHING"
     }

     



}