// Geração de números aleatórios e seu arredondamento
const randomA = Math.random() * 100; // Número aleatório de 0 a 100
const randomB = Math.random() * 100; // Número aleatório de 0 a 100

const intA = Math.round(randomA); // Arredonda para o inteiro mais próximo
const intB = Math.round(randomB); // Arredonda para o inteiro mais próximo

// Encontrar os valores máximo e mínimo
let maxNumber = Math.max(intA, intB);
let minNumber = Math.min(intA, intB);

// Exibindo os resultados
console.log('Números gerados:', randomA, randomB);
console.log('Valor máximo:', maxNumber);
console.log('Valor mínimo:', minNumber);

