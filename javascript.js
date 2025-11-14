// Functions

function add(a, b){
    return (a + b);
}

function subtract(a, b){
    return (a - b);
}

function multiply(a, b){
    return (a * b);
}

function divide(a, b){
    if(b === 0){
        return "Not cool!"
    }
    return a / b;
}

function operate(a, b, operator){

    let num1 = parseFloat(a);
    let num2 = parseFloat(b);

    switch(operator){
        case "+": 
            return add(num1, num2);
        case "-": 
            return subtract(num1, num2);
        case "*": 
            return multiply(num1, num2);
        case "/": 
            return divide(num1, num2);
        default:
            return "Invalid Operator";
    }
}

function populateDisplay(currentDisplayValue){
    display.textContent = currentDisplayValue;
}

// Page operations

let numberOne = null;
let numberTwo = null;
let operation = "";
let currentDisplayValue = "0";
let resultDisplayed = false;
const display = document.querySelector("#display");

populateDisplay(currentDisplayValue);


const numberButtons = document.querySelectorAll(".btn.number");
numberButtons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        if(!resultDisplayed){
            if(currentDisplayValue === "0"){
                currentDisplayValue = button.id;
                populateDisplay(currentDisplayValue);
            }
            else{
                currentDisplayValue += button.id;
                populateDisplay(currentDisplayValue);
            }
        }
        else{
            currentDisplayValue = button.id;
            resultDisplayed = false;
            populateDisplay(currentDisplayValue);
        }
    });
});

const operatorButtons = document.querySelectorAll(".btn.operator");
operatorButtons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        if(numberOne !== null && operation !== "" && !resultDisplayed){
            
            let result = operate(numberOne, currentDisplayValue, operation);

            if (typeof result === 'number') {
                if (result % 1 !== 0) {
                    result = parseFloat(result.toFixed(4));
                }
            }

            currentDisplayValue = result.toString();
            populateDisplay(currentDisplayValue);
            
            numberOne = parseFloat(currentDisplayValue); 
            
            operation = button.id;
            resultDisplayed = true;
        }
        else{
            numberOne = parseFloat(currentDisplayValue);
            operation = button.id;
            resultDisplayed = true;
        }
    });
});

const equalButton = document.querySelector(".btn.equalOperator");
equalButton.addEventListener("click", ()=>{
    if(numberOne !== null && operation !== ""){
        
        let result = operate(numberOne, currentDisplayValue, operation);

        if (typeof result === 'number') {
            if (result % 1 !== 0) { // Checks if it's a decimal
                result = parseFloat(result.toFixed(4));
            }
        }

        currentDisplayValue = result.toString();
        numberOne = null;
        operation = "";
        resultDisplayed = true;
        populateDisplay(currentDisplayValue);
    }
});

const clearButton = document.querySelector("#clear");
clearButton.addEventListener("click", ()=>{
    numberOne = null;
    operation = "";
    resultDisplayed = false;
    currentDisplayValue = "0";
    populateDisplay(currentDisplayValue);
});

const decimalButton = document.querySelector(".btn.decimal");
decimalButton.addEventListener("click", () => {
    if (resultDisplayed) {
        currentDisplayValue = "0.";
        resultDisplayed = false; 
        populateDisplay(currentDisplayValue);
        return;
    }

    if (currentDisplayValue.includes(".")) {
        return;
    }

    currentDisplayValue += ".";
    populateDisplay(currentDisplayValue);
});

const backspaceButton = document.querySelector("#backspace");
backspaceButton.addEventListener("click", ()=>{
    if(resultDisplayed){
        return;
    }
    if(currentDisplayValue.length === 1){
        currentDisplayValue = "0";
    }
    else{
        currentDisplayValue = currentDisplayValue.slice(0, -1);
    }

    populateDisplay(currentDisplayValue);
});

// Keyboard Support

window.addEventListener('keydown', (event) => {
    const key = event.key;
    let button;

    if (key >= '0' && key <= '9') {
        button = document.querySelector(`.btn.number[id="${key}"]`);
        if (button) {
            event.preventDefault();
            button.click();
        }
        return;
    }

    if (['+', '-', '*', '/'].includes(key)) {
        button = document.querySelector(`.btn.operator[id="${key}"]`);
        if (button) {
            event.preventDefault();
            button.click();
        }
        return;
    }

    switch (key) {
        case '=':
        case 'Enter':
            button = document.querySelector('.btn.equalOperator');
            break;
            
        case 'Backspace':
            button = document.querySelector('#backspace');
            break;
            
        case 'c':
        case 'Escape':
            button = document.querySelector('#clear');
            break;
            
        case '.':
            button = document.querySelector('.btn.decimal');
            break;
    }

    if (button) {
        event.preventDefault();
        button.click();
    }
});