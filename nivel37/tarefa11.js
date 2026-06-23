function createCounter() {
  let count = 0;
  return function() {
    count += 1;
    return count;
  };
}

// Criação de dois contadores independentes
const counter1 = createCounter();
const counter2 = createCounter();

// Demonstração do funcionamento do primeiro contador
console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter1()); // 3

// Demonstração do funcionamento do segundo contador
console.log(counter2()); // 1
console.log(counter2()); // 2
console.log(counter2()); // 3