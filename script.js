let currentDisplay = '0';
let shouldResetDisplay = false;
const historyList = [];

// 更新显示屏
function updateDisplay() {
    document.getElementById('display').textContent = currentDisplay;
}

// 添加数字
function appendNumber(num) {
    if (shouldResetDisplay) {
        currentDisplay = num;
        shouldResetDisplay = false;
    } else {
        currentDisplay = currentDisplay === '0' ? num : currentDisplay + num;
    }
    updateDisplay();
}

// 添加运算符
function appendOperator(operator) {
    const lastChar = currentDisplay.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentDisplay = currentDisplay.slice(0, -1) + operator;
    } else {
        currentDisplay += operator;
    }
    shouldResetDisplay = false;
    updateDisplay();
}

// 清除显示屏
function clearDisplay() {
    currentDisplay = '0';
    updateDisplay();
}

// 删除最后一个字符
function deleteLast() {
    if (currentDisplay.length > 1) {
        currentDisplay = currentDisplay.slice(0, -1);
    } else {
        currentDisplay = '0';
    }
    updateDisplay();
}

// 计算结果
function calculate() {
    try {
        // 保存原始表达式
        const expression = currentDisplay;
        
        // 计算结果（使用 eval，但在生产环境中应该用更安全的解析器）
        let result = eval(currentDisplay);
        
        // 处理浮点数精度问题
        if (typeof result === 'number' && !Number.isInteger(result)) {
            result = parseFloat(result.toFixed(8));
        }
        
        // 添加到历史记录
        addToHistory(expression, result);
        
        // 更新显示
        currentDisplay = result.toString();
        shouldResetDisplay = true;
        updateDisplay();
        
    } catch (error) {
        currentDisplay = '错误';
        updateDisplay();
        setTimeout(() => {
            currentDisplay = '0';
            updateDisplay();
        }, 1500);
    }
}

// 添加到历史记录
function addToHistory(expression, result) {
    const historyItem = {
        expression: expression,
        result: result,
        time: new Date().toLocaleTimeString('zh-CN')
    };
    
    historyList.unshift(historyItem);
    
    // 只保留最近 10 条记录
    if (historyList.length > 10) {
        historyList.pop();
    }
    
    // 更新历史记录显示
    updateHistoryDisplay();
}

// 更新历史记录显示
function updateHistoryDisplay() {
    const historyDiv = document.getElementById('history-list');
    historyDiv.innerHTML = historyList.map(item => 
        `<div class="history-item">${item.time}: ${item.expression} = ${item.result}</div>`
    ).join('');
}

// 键盘支持
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '+' || e.key === '-') {
        appendOperator(e.key);
    } else if (e.key === '*') {
        appendOperator('*');
    } else if (e.key === '/') {
        appendOperator('/');
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clearDisplay();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === '.') {
        appendNumber('.');
    }
});

// 初始化
updateDisplay();
