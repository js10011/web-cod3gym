// Declaração da variável x usando let
if (true) {
    let x = 10;
    console.log("Valor de x dentro do bloco if (let):", x); // Saída esperada: 10
}

// Impressão do valor da variável x fora do bloco if (let)
console.log("Valor de x fora do bloco if (let):", x);


// Declaração da variável y usando var
if (true) {
    var y = 20;
    console.log("Valor de y dentro do bloco if (var):", y); // Saída esperada: 20
}

// Impressão do valor da variável y fora do bloco if (var)
console.log("Valor de y fora do bloco if (var):", y); // Saída esperada: 20