const display = document.getElementById("display");

let current = "0";

function updateDisplay() {
  display.textContent = current;
}

function inputDigit(digit) {
  if (current === "0") {
    current = digit;
  } else {
    current += digit;
  }
}

function inputDecimal() {
  if (!current.includes(".")) {
    current += ".";
  }
}

function clearCalculator() {
  current = "0";
  updateDisplay();
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const { digit, action } = button.dataset;

  if (digit !== undefined) {
    inputDigit(digit);
  } else if (action === "decimal") {
    inputDecimal();
  } else if (action === "clear") {
    clearCalculator();
  }

  updateDisplay();
});