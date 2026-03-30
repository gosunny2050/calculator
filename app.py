from flask import Flask, request, jsonify
import math

app = Flask(__name__)

@app.route('/api/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    x = data.get('x')
    y = data.get('y')
    op = data.get('operator')
    
    try:
        x = float(x)
        y = float(y)
        
        result = 0
        
        if op == '+':
            result = x + y
        elif op == '-':
            result = x - y
        elif op == '*':
            result = x * y
        elif op == '/':
            if y == 0:
                return jsonify({'error': 'Division by zero is not allowed'}), 400
            result = x / y
        elif op == '^':
            result = math.pow(x, y)
        elif op == 'sqrt':
            if x < 0:
                return jsonify({'error': 'Square root of negative number is not allowed'}), 400
            result = math.sqrt(x)
        elif op == 'log':
            if x <= 0:
                return jsonify({'error': 'Logarithm of non-positive number is not allowed'}), 400
            result = math.log10(x)
        else:
            return jsonify({'error': 'Invalid operator'}), 400
        
        return jsonify({'result': result})
    
    except ValueError:
        return jsonify({'error': 'Invalid number format'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'message': 'Calculator API is running'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)