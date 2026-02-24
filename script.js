let currentInput = '0';
let previousInput = '';
let operation = null;
let memory = 0;

const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');
const memoryTag = document.getElementById('memory-indicator');

// Theme Switcher
document.getElementById('theme-toggle').addEventListener('click', () => {
    const root = document.documentElement;
    root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentInput === '') return;
    if (previousInput !== '') compute();
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+': computation = prev + current; break;
        case '-': computation = prev - current; break;
        case '*': computation = prev * current; break;
        case '/': computation = prev / current; break;
        default: return;
    }

    // FIXING CALCULATION ERRORS: 
    // We use toPrecision and parseFloat to strip away floating point junk like 0.0000000000004
    currentInput = parseFloat(computation.toPrecision(12)).toString();
    
    operation = undefined;
    previousInput = '';
    updateDisplay();
}

// Memory Functions
function memoryAdd() {
    memory += parseFloat(currentInput || 0);
    memoryTag.style.visibility = 'visible';
}

function memoryClear() {
    memory = 0;
    memoryTag.style.visibility = 'hidden';
}

function memoryRecall() {
    currentInput = memory.toString();
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    updateDisplay();
}

function updateDisplay() {
    currentDisplay.innerText = currentInput;
    previousDisplay.innerText = operation ? `${previousInput} ${operation}` : '';
}
