// Criação do array de números de 1 a 10
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Inicialização da variável para armazenar a soma dos elementos
let sum = 0;

// Iteração dos elementos do array usando o loop for...of
for (const number of numbers) {
  // Impressão de cada elemento do array no console
  console.log(number);
  
  // Adicionando o elemento atual à soma
  sum += number;
}

// Impressão da soma de todos os elementos do array no console
console.log('Soma:', sum);