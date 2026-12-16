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

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const { digit } = button.dataset;

  if (digit !== undefined) {
    inputDigit(digit);
    updateDisplay();
  }
});