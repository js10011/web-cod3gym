const greet = function(name) {
    return `Hello, ${name}!`;
};

console.log(greet('Bob'));

// Função de seta que retorna uma saudação
const greet = name => `Hello, ${name}!`;
// Exibe no console a saudação para 'Charlie'
console.log(greet('Charlie'));