// Função que calcula o preço com imposto
function calculatePrice(price, tax = price * 0.1) {
    return price + tax;
}

// Chamada da função com um argumento
console.log(calculatePrice(100)); // Resultado esperado: 110

// Chamada da função com dois argumentos
console.log(calculatePrice(100, 20)); // Resultado esperado: 120