// Solicitamos a idade do usuário
const stringAge = prompt("Digite sua idade");
const age = parseInt(stringAge);

// Solicitamos a posse de carteira de motorista
const stringLicense = prompt("Você tem carteira de motorista? (yes ou no)");
const hasLicense = stringLicense.toLowerCase() === 'yes';

// Verificamos as condições e exibimos a mensagem correspondente
if (age >= 18 && hasLicense) {
  console.log("Você pode dirigir");
} else {
  console.log("Você não pode dirigir");
}