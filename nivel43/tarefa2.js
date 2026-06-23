// Operação síncrona
console.log('1. Saída síncrona');

// Operação assíncrona com Promise
Promise.resolve().then(() => {
  console.log('3. Promise.then');
});

// Operação síncrona
console.log('2. Saída síncrona');

// Operação assíncrona com setTimeout
setTimeout(() => {
  console.log('4. setTimeout');
}, 0);