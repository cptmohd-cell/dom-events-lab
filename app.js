/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let displayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecond = false;

/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const displayEl =
  document.querySelector('#display') ||
  document.querySelector('.display') ||
  document.querySelector('.screen') ||
  document.querySelector('.output');

/*----------------------------- Event Listeners -----------------------------*/
/*------------------------------ Functions ---------------------------------*/
function updateDisplay() {
  if (!displayEl) return;
  if ('value' in displayEl) displayEl.value = displayValue;
  else displayEl.textContent = displayValue;
}

function clearAll() {
  displayValue = '0';
  firstOperand = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay();
}

function inputDigit(digit) {
  if (waitingForSecond) {
    displayValue = digit;
    waitingForSecond = false;
  } else {
    displayValue = displayValue === '0' ? digit : displayValue + digit;
  }
}

function inputDecimal() {
  if (waitingForSecond) {
    displayValue = '0.';
    waitingForSecond = false;
    return;
  }
  if (!displayValue.includes('.')) displayValue += '.';
}

function performCalculation(nextOperator) {
  const inputValue = parseFloat(displayValue);
  if (operator && firstOperand != null && !waitingForSecond) {
    let result;
    switch (operator) {
      case '+':
        result = firstOperand + inputValue;
        break;
      case '-':
        result = firstOperand - inputValue;
        break;
      case '*':
        result = firstOperand * inputValue;
        break;
      case '/':
        result = inputValue === 0 ? 'Error' : firstOperand / inputValue;
        break;
      default:
        result = inputValue;
    }
    displayValue = String(result);
    firstOperand = result === 'Error' ? null : Number(result);
  } else if (!operator) {
    firstOperand = inputValue;
  }
  operator = nextOperator;
  waitingForSecond = true;
  updateDisplay();
} 

if (calculator) {
  calculator.addEventListener('click', (event) => {
    const target = event.target;
    if (!target.classList) return;

    const txt = target.innerText.trim();

     if (target.classList.contains('number') || /^\d$/.test(txt)) {
      inputDigit(txt);
      updateDisplay();
      return;
    }

 
    if (txt === '.' || target.classList.contains('decimal')) {
      inputDecimal();
      updateDisplay();
      return;
    }

    
    if (txt.toUpperCase() === 'C' || txt.toUpperCase() === 'AC' || target.classList.contains('clear')) {
      clearAll();
      return;
    }

    
    if (txt === '=' || target.classList.contains('equals')) {
    
      performCalculation(null);
      operator = null;
      waitingForSecond = false;
      return;
    }

   
    if (['+', '-', '×', '÷', '*', '/'].includes(txt) || target.classList.contains('operator')) {
    
      let op = txt;
      if (op === '×') op = '*';
      if (op === '÷') op = '/';
      performCalculation(op);
      return;
    }
  });
}


updateDisplay();