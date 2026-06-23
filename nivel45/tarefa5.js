// Declaração do Set para armazenar endereços de email únicos
const emailSet = new Set();

// Adição de endereços de email, incluindo duplicatas
emailSet.add('example1@example.com');
emailSet.add('example2@example.com');
emailSet.add('example3@example.com');
emailSet.add('example2@example.com'); // email duplicado

// Verificação de presença de um dos emails
console.log(emailSet.has('example2@example.com')); // deve retornar true

// Remoção de um dos emails
emailSet.delete('example1@example.com');

// Exibição de todos os endereços de email únicos usando o loop for...of
for (const email of emailSet) {
  console.log(email);
}

// Limpeza do Set, removendo todos os endereços de email
emailSet.clear();