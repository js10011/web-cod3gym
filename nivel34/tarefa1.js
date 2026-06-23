// Solicita o número n ao usuário
const string = prompt("Digite o número n:");
let n = parseInt(string);

// Inicializa as variáveis
let sum = 0;
let i = 1;

// Usa um loop while para encontrar a soma de todos os números de 1 a n
while (i <= n) {
    sum += i;
    i++;
}

// Exibe o resultado na tela
console.log("A soma dos números de 1 a " + n + " é igual a " + sum);