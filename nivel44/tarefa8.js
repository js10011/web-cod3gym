function maxOfArray(numbers) {
    return Math.max.apply(null, numbers);
}

// Teste da função
const testArray = [3, 5, 7, 2, 8];
console.log(maxOfArray(testArray)); // Saída: 8