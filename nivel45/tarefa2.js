const myIterable = {
  n: 100, // exemplo de valor n, você pode alterá-lo na inicialização
  
  [Symbol.iterator]: function* () {
    let a = 0, b = 1;
    while (a < this.n) {
      yield a;
      [a, b] = [b, a + b];
    }
  }
};

// Exemplo de uso:
for (const num of myIterable) {
  console.log(num);
}