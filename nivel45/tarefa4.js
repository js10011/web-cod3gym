function* dynamicUpdateGenerator(initialValue) {
    let currentValue = initialValue;
    while (true) {
        const increment = yield currentValue;
        currentValue += increment !== undefined ? increment : 0;
    }
}

// Inicializamos o gerador com o valor inicial 10
const generator = dynamicUpdateGenerator(10);

// Demonstração do funcionamento do gerador
console.log(generator.next().value);   // 10
console.log(generator.next(5).value);  // 15 (10 + 5)
console.log(generator.next(3).value);  // 18 (15 + 3)
console.log(generator.next(-2).value); // 16 (18 - 2)
console.log(generator.next(7).value);  // 23 (16 + 7)