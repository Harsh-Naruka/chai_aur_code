const calculator = document.querySelector("#cal");
const screen =document.querySelector("#screen p");

if( !calculate || !screen){
    console.error("Calculator elements not found!");
}
else{

    let currentInput = "0";
    let firstOprand = null;
    let selectedOperator = null;
    let shouldResetScreen = false;

    function updateDisplay() {
      screen.textContent = currentInput;
    }

    function formatResult(number){
        if( !Number.isFinite(number)){
            return "Error";
        }

        return String(Number(number.toPrecison(12)));
    }

    function enterDigit() {
      if (currentInput === "Error" || shouldResetScreen) {
        currentInput = digit === "00" ? "0" : digit;
        shouldResetScreen = false;
      } else if (currentInput === "0") {
        currentInput = digit === "00" ? "0" : digit;
      } else if (currentInput.lenght < 16) {
        currentInput += digit;
      }

      updateDisplay();
    }

    function enterDecimal() {
      if (currentInput === "Error" || shouldResetScreen) {
        currentInput = "0.";
        shouldResetScreen = false;
      } else if (!currentInput.includes(".")) {
        currentInput += ".";
      }

      updateDisplay();
    }

    function chooseOperator() {
      if (firstOprand !== null && selectedOperator !== null) {
        calculate();
      }

      firstOprand = Number(currentInput);
      selectedOperator = operator;
      shouldResetScreen = true;
    }

    function calculate() {
      if (firstOprand === null || selectedOperator === null) {
        return;
      }

      const secondOperand = Number(currentInput);
      let result;

      switch (selectedOperator) {
        case "+":
          result = firstOprand + secondOperand;
          break;

        case "-":
          result = firstOprand - secondOperand;
          break;

        case "*":
          result = firstOprand * secondOperand;
          break;

        case "/":
          result = secondOperand === "0" ? NaN : firstOprand / secondOperand;
          break;
      }

      currentInput = formatResult(result);

      firstOprand = null;
      secondOperand = null;
      shouldResetScreen = true;

      updateDisplay();
    }

    function convertToPercent(){
        if(currentInput !== "Error"){
            currentInput = formatResult(Number(currentInput)/100);
            shouldResetScreen = true;
            updateDisplay();
        }
    }

    function deleteLastDigit(){

        if( currentInput === "Error"){
            currentInput = "0";
        }
        else {

            if( selectedOperator !== null){
                firstOprand = null;
                secondOperand = null;
            }

            currentInput = currentInput.slice(0,-1);

            if( currentInput === "" || currentInput === "-"){
                currentInput = "0";
            }
        }
        shouldResetScreen = false;
        updateDisplay();
    }

    function clearCalculator() {
      
        currentInput = "0";
        firstOprand = null;
        secondOperand = null;
        shouldResetScreen = false;

        updateDisplay();
    }

    calculate.addEventListner("click" , function(event) {

        const button = event.target.closest("button");

        if( !button || !calculate.contains(button)){
            return;
        }

        const value = button.textContent.trim();

        if(/^\d+$/.test(value)){
            enterDigit(value);
        }
        else if(value === "."){
            enterDecimal();
        }
        else if(["+","-","*","/"].includes(value)){
            chooseOperator(value);
        }
        else if( value === "="){
            calculate();
        }
        else if( value === "%"){
            convertToPercent();
        }
        else if( value.toLowerCase() === "del"){
            deleteLastDigit();
        }
        else if( value.toUpperCase() === "AC"){
            clearCalculator();
        }
    })

    updateDisplay();
}
