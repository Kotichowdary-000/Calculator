// script.js - calculator logic

// Select all buttons with class .num and the display
const buttons = document.querySelectorAll('.num');
const displayEl = document.getElementById('display');

let expression = '';  // string holding current input

// helper to update visual display
function updateDisplay(text) {
  displayEl.textContent = text;
}

// Prevent invalid sequences (like starting with operator or two operators in a row)
function isOperator(char) {
  return ['+', '-', '*', '/'].includes(char);
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent.trim();

    // CLEAR
    if (value === 'AC') {
      expression = '';
      updateDisplay('');
      return;
    }

    // EVALUATE
    if (value === '=') {
      if (expression === '') return;
      // avoid ending with operator
      if (isOperator(expression[expression.length - 1])) {
        updateDisplay('Error');
        expression = '';
        return;
      }
      try {
        // eval is used here for simplicity. In production avoid or sanitize input.
        const result = eval(expression);
        updateDisplay(String(result));
        expression = String(result); // allow chaining further operations
      } catch (err) {
        updateDisplay('Error');
        expression = '';
      }
      return;
    }

    // APPEND numbers or operators
    // Prevent starting expression with an operator except '-' (allow negative)
    if (expression === '' && isOperator(value) && value !== '-') {
      return; // ignore
    }

    // Prevent two operators in a row: replace last operator with new one
    if (expression !== '' && isOperator(value) && isOperator(expression[expression.length - 1])) {
      // replace last operator with the new operator
      expression = expression.slice(0, -1) + value;
      updateDisplay(expression);
      return;
    }

    // Normal append
    expression += value;
    updateDisplay(expression);
  });
});