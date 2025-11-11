const displayResult = document.querySelector('.result');
const displayHistory = document.querySelector('.history');
const buttons = document.querySelector('.buttons');

let currentInput = '0';
let operator = null;
let previousInput = null;
let shouldResetDisplay = false;

buttons.addEventListener('click', (event) => {
    const target = event.target;
    const action = target.textContent;

    if (target.classList.contains('button')) {
        if (target.classList.contains('operator')) {
            handleOperator(action);
        } else {
            handleNumber(action);
        }
        updateDisplay();
    }
});

function handleNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }

    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else if (number === '.' && currentInput.includes('.')) {
        return;
    } else {
        currentInput += number;
    }
}

function handleOperator(op) {
    if (op === 'AC') {
        currentInput = '0';
        operator = null;
        previousInput = null;
        displayHistory.textContent = '';
    } else if (op === 'C') {
        currentInput = '0';
    } else if (op === '%') {
        currentInput = (parseFloat(currentInput) / 100).toString();
    } else if (op === '=') {
        if (operator && previousInput !== null) {
            const result = calculate(previousInput, currentInput, operator);
            displayHistory.textContent = `${previousInput} ${operator} ${currentInput} =`;
            currentInput = result.toString();
            operator = null;
            previousInput = null;
            shouldResetDisplay = true;
        }
    } else {
        if (operator && previousInput !== null) {
            const result = calculate(previousInput, currentInput, operator);
            previousInput = result.toString();
            displayHistory.textContent = `${previousInput} ${op}`;
        } else {
            previousInput = currentInput;
            displayHistory.textContent = `${previousInput} ${op}`;
        }
        operator = op;
        shouldResetDisplay = true;
    }
}

function calculate(a, b, op) {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    switch (op) {
        case '+':
            return numA + numB;
        case '-':
            return numA - numB;
        case '*':
            return numA * numB;
        case '/':
            if (numB === 0) {
                return 'Error';
            }
            return numA / numB;
        default:
            return numB;
    }
}

function updateDisplay() {
    displayResult.textContent = currentInput;
}
