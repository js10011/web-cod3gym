const user = {
  nome: "Alice",
  idade: 25,
  profissão: "Engineer"
};

for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}