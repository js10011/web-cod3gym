function showItems(firstItem, ...restItems) {
    console.log(firstItem);
    console.log(restItems);
}

// Exemplos de chamada da função com diferentes quantidades de argumentos
showItems("maçã", "banana", "pêra");
showItems("carro");
showItems("primeiro", "segundo", "terceiro", "quarto");