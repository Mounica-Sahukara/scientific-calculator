let display = document.getElementById("display");

function append(value){
    if(display.innerText === "0"){
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay(){
    display.innerText = "0";
}

function erase(){
    display.innerText = display.innerText.slice(0,-1) || "0";
}

function calculate(){
    try{
        display.innerText = Function('"use strict";return (' + display.innerText + ')')();
    }catch{
        display.innerText = "Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown",function(e){
    const key = e.key;
    if(!isNaN(key) || "+-*/.%()".includes(key)){
        append(key);
    }
    if(key==="Enter") calculate();
    if(key==="Backspace") erase();
    if(key==="Escape") clearDisplay();
});
