const expression = document.getElementById("expression");
const display = document.getElementById("display");

let current = "0";
let previous = null;
let operator = null;
let overwrite = false;

function updateDisplay() {
  display.textContent = current;

  if (previous !== null && operator !== null) {
    expression.textContent = `${previous} ${operator}`;
  } else {
    expression.textContent = "";
  }
}

function inputDigit(digit) {
  if (overwrite || current === "0") {
    current = digit;
    overwrite = false;
  } else {
    current += digit;
  }
}

function inputDecimal() {
  if (overwrite) {
    current = "0.";
    overwrite = false;
    return;
  }

  if (!current.includes(".")) {
    current += ".";
  }
}

function calculate(firstNumber, secondNumber, selectedOperator) {
  if (selectedOperator === "+") {
    return firstNumber + secondNumber;
  }

  if (selectedOperator === "-") {
    return firstNumber - secondNumber;
  }

  return secondNumber;
}

function chooseOperator(selectedOperator) {
  if (operator !== null && !overwrite) {
    previous = calculate(
      previous,
      parseFloat(current),
      operator
    );

    current = String(previous);
  } else if (operator === null) {
    previous = parseFloat(current);
  }

  operator = selectedOperator;
  overwrite = true;
}

function calculateResult() {
  if (operator === null) {
    return;
  }

  const firstNumber = previous;
  const secondNumber = parseFloat(current);
  const selectedOperator = operator;
  const result = calculate(
    firstNumber,
    secondNumber,
    selectedOperator
  );

  expression.textContent =
    `${firstNumber} ${selectedOperator} ${secondNumber} =`;

  current = String(result);
  previous = null;
  operator = null;
  overwrite = true;
}

function clearCalculator() {
  current = "0";
  previous = null;
  operator = null;
  overwrite = false;
  expression.textContent = "";
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const {
    digit,
    action,
    operator: selectedOperator
  } = button.dataset;

  if (digit !== undefined) {
    inputDigit(digit);
  } else if (selectedOperator !== undefined) {
    chooseOperator(selectedOperator);
  } else if (action === "decimal") {
    inputDecimal();
  } else if (action === "equals") {
    calculateResult();
  } else if (action === "clear") {
    clearCalculator();
  }

  updateDisplay();
});