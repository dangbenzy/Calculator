let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2
let result = document.getElementById("sum-el")


function add(){
    let addition= num1 + num2
    result.textContent="sum: "+addition
}

function subtract(){
    let subtraction = num1 - num2
    result.textContent= "Subtraction: "+subtraction
}

function divide(){
    let division = num1/num2
    result.textContent= "Division: "+division
}
function multiply(){
    let multlipication= num1*num2
    result.textContent= "Multlipication: "+multlipication
}