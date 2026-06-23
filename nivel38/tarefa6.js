const numbers = [5, -1, 8, 12, -7];
const containsNegative = numbers.some(num => num < 0);
console.log(containsNegative);


const numbers = [2, 4, 6, 8, 10];
const allEven = numbers.every(num => num % 2 === 0);
console.log(allEven);