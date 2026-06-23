class Calculator {
    add(a, b) {
        if (typeof a === 'number' && typeof b === 'number') {
            return a + b;
        } else if (Array.isArray(a) && Array.isArray(b)) {
            return [...a, ...b];
        } else {
            throw new Error('Arguments must be either both numbers or both arrays');
        }
    }
}

// Criando uma instância da classe Calculator
const calculator = new Calculator();

// Testando o método add com números
console.log(calculator.add(1, 2)); // Saída esperada: 3

// Testando o método add com arrays
console.log(calculator.add([1, 2], [3, 4])); // Saída esperada: [1, 2, 3, 4]

// Exemplo de uso incorreto (erro será lançado)
console.log(calculator.add(1, [2, 3])); // Saída esperada: erro