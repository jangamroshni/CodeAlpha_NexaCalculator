let display = document.getElementById('display');
        let expression = '';

        function appendToDisplay(value) {
            if (display.textContent === '0' && value !== '.') {
                expression = value;
            } else {
                expression += value;
            }
            display.textContent = expression;
        }

        function clearDisplay() {
            expression = '';
            display.textContent = '0';
        }

        function backspace() {
            expression = expression.slice(0, -1);
            display.textContent = expression || '0';
        }

        function calculate() {
            try {
                let result = eval(expression);
                if (isNaN(result) || !isFinite(result)) {
                    display.textContent = 'Error';
                    expression = '';
                } else {
                    display.textContent = result;
                    expression = result.toString();
                }
            } catch (e) {
                display.textContent = 'Error';
                expression = '';
            }
        }

        // Enhanced keyboard support with modulo
        document.addEventListener('keydown', (event) => {
            const key = event.key;
            if (key >= '0' && key <= '9') {
                appendToDisplay(key);
            } else if (key === '.') {
                appendToDisplay(key);
            } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                appendToDisplay(key);
            } else if (key === 'Enter' || key === '=') {
                calculate();
            } else if (key === 'Escape' || key === 'c' || key === 'C') {
                clearDisplay();
            } else if (key === 'Backspace') {
                backspace();
            } else if (key === '(' || key === ')') {
                appendToDisplay(key);
            }
        });