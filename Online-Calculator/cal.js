const calculator = document.querySelector("#cal");
const screen = document.querySelector("#screen p");

if (!calculator || !screen) {
  console.error("Calculator elements not found!");
} else {
  // Variables
  let currentInput = "0";
  let firstOperand = null;
  let selectedOperator = null;
  let shouldResetScreen = false;

  // Update display
  function updateDisplay() {
    screen.textContent = currentInput;
  }

  // Format result
  function formatResult(number) {
    if (!Number.isFinite(number)) {
      return "Error";
    }

    return String(Number(number.toPrecision(12)));
  }

  // Enter numbers
  function enterDigit(digit) {
    if (currentInput === "Error" || shouldResetScreen) {
      currentInput = digit === "00" ? "0" : digit;
      shouldResetScreen = false;
    } else if (currentInput === "0") {
      currentInput = digit === "00" ? "0" : digit;
    } else if (currentInput.length < 16) {
      currentInput += digit;
    }

    updateDisplay();
  }

  // Decimal button
  function enterDecimal() {
    if (currentInput === "Error" || shouldResetScreen) {
      currentInput = "0.";
      shouldResetScreen = false;
    } else if (!currentInput.includes(".")) {
      currentInput += ".";
    }

    updateDisplay();
  }

  // Select operator
  function chooseOperator(operator) {
    if (currentInput === "Error") {
      return;
    }

    if (selectedOperator !== null && shouldResetScreen) {
      selectedOperator = operator;
      return;
    }

    if (firstOperand !== null && selectedOperator !== null) {
      calculate();
    }

    firstOperand = Number(currentInput);
    selectedOperator = operator;
    shouldResetScreen = true;
  }

  // Calculate result
  function calculate() {
    if (firstOperand === null || selectedOperator === null) {
      return;
    }

    const secondOperand = Number(currentInput);
    let result;

    switch (selectedOperator) {
      case "+":
        result = firstOperand + secondOperand;
        break;

      case "-":
        result = firstOperand - secondOperand;
        break;

      case "*":
        result = firstOperand * secondOperand;
        break;

      case "/":
        result = secondOperand === 0 ? NaN : firstOperand / secondOperand;
        break;

      default:
        return;
    }

    currentInput = formatResult(result);

    firstOperand = null;
    selectedOperator = null;
    shouldResetScreen = true;

    updateDisplay();
  }

  // Percentage
  function convertToPercent() {
    if (currentInput !== "Error") {
      currentInput = formatResult(Number(currentInput) / 100);

      shouldResetScreen = true;
      updateDisplay();
    }
  }

  // Delete last digit
  function deleteLastDigit() {
    if (currentInput === "Error") {
      currentInput = "0";
    } else if (shouldResetScreen) {
      currentInput = "0";
      shouldResetScreen = false;
    } else {
      currentInput = currentInput.slice(0, -1);

      if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
      }
    }

    updateDisplay();
  }

  // Clear calculator
  function clearCalculator() {
    currentInput = "0";
    firstOperand = null;
    selectedOperator = null;
    shouldResetScreen = false;

    updateDisplay();
  }

  // Handle button clicks
  calculator.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button || !calculator.contains(button)) {
      return;
    }

    const value = button.textContent.trim();

    if (/^\d+$/.test(value)) {
      enterDigit(value);
    } else if (value === ".") {
      enterDecimal();
    } else if (["+", "-", "*", "/"].includes(value)) {
      chooseOperator(value);
    } else if (value === "=") {
      calculate();
    } else if (value === "%") {
      convertToPercent();
    } else if (value.toLowerCase() === "del") {
      deleteLastDigit();
    } else if (value.toUpperCase() === "AC") {
      clearCalculator();
    }
  });

  // Initialize display
  updateDisplay();
}
