const display = document.getElementById("display");

function addValue(value) {
    display.value += value;
}

function clearScreen() {
    display.value="";
}

function deleteCharacter() {
    display.value=display.value.slice(0,-1);
}

function calculateResult() {

    try {
        display.value=eval(display.value);
    }
    catch {
        display.value="Error";
    }
}
//Use of Keyboard for operations in calculator
document.addEventListener("keydown",function(event) {
    const key = event.key;
    if((key>="0" && key <= "9") || key === "+" || key === "-" || key === "*" || key === "/" || key === "%" || key === "." ) {
        addValue(key);
    } 

    else if(key==="Enter") {
        calculateResult();
    }

    else if(key==="Backspace"){
        deleteCharacter();
    }

    else if(key==="Escape")
    {
        clearScreen();
    }
});