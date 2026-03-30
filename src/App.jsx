import React, { useState } from 'react';

function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [waitingForOperand, setWaitingForOperand] = useState(true);
  const [operator, setOperator] = useState(null);
  const [value, setValue] = useState(null);

  const handleDigitClick = (digit) => {
    if (waitingForOperand) {
      setDisplayValue(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? String(digit) : displayValue + digit);
    }
  };

  const handleDecimalClick = () => {
    if (waitingForOperand) {
      setDisplayValue('0.');
      setWaitingForOperand(false);
    } else if (displayValue.indexOf('.') === -1) {
      setDisplayValue(displayValue + '.');
    }
  };

  const handleClearClick = () => {
    setDisplayValue('0');
    setWaitingForOperand(true);
    setOperator(null);
    setValue(null);
  };

  const handleOperatorClick = (nextOperator) => {
    const inputValue = parseFloat(displayValue);

    if (value === null) {
      setValue(inputValue);
    } else if (operator) {
      const currentValue = value || 0;
      const newValue = calculate(currentValue, operator, inputValue);
      setValue(newValue);
      setDisplayValue(String(newValue));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const handleEqualsClick = () => {
    if (operator && !waitingForOperand) {
      const inputValue = parseFloat(displayValue);
      const currentValue = value || 0;
      const newValue = calculate(currentValue, operator, inputValue);
      setDisplayValue(String(newValue));
      setValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  const calculate = (x, op, y) => {
    switch (op) {
      case '+':
        return x + y;
      case '-':
        return x - y;
      case '*':
        return x * y;
      case '/':
        return y !== 0 ? x / y : 'Error';
      default:
        return y;
    }
  };

  const handlePercentageClick = () => {
    const inputValue = parseFloat(displayValue);
    setDisplayValue(String(inputValue / 100));
  };

  return (
    <div className="calculator">
      <div className="display">
        <input type="text" value={displayValue} readOnly />
      </div>
      <div className="buttons">
        <button className="btn clear" onClick={handleClearClick}>C</button>
        <button className="btn operator" onClick={handlePercentageClick}>%</button>
        <button className="btn operator" onClick={() => handleOperatorClick('/')}>÷</button>
        <button className="btn operator" onClick={() => handleOperatorClick('*')}>×</button>

        <button className="btn" onClick={() => handleDigitClick(7)}>7</button>
        <button className="btn" onClick={() => handleDigitClick(8)}>8</button>
        <button className="btn" onClick={() => handleDigitClick(9)}>9</button>
        <button className="btn operator" onClick={() => handleOperatorClick('-')}>-</button>

        <button className="btn" onClick={() => handleDigitClick(4)}>4</button>
        <button className="btn" onClick={() => handleDigitClick(5)}>5</button>
        <button className="btn" onClick={() => handleDigitClick(6)}>6</button>
        <button className="btn operator" onClick={() => handleOperatorClick('+')}>+</button>

        <button className="btn" onClick={() => handleDigitClick(1)}>1</button>
        <button className="btn" onClick={() => handleDigitClick(2)}>2</button>
        <button className="btn" onClick={() => handleDigitClick(3)}>3</button>
        <button className="btn equals" onClick={handleEqualsClick}>=</button>

        <button className="btn zero" onClick={() => handleDigitClick(0)}>0</button>
        <button className="btn" onClick={handleDecimalClick}>.</button>
      </div>
    </div>
  );
}

export default App;