// Criação do objeto Map
const userRoles = new Map();

// Adição de usuários e seus papéis
userRoles.set('Alice', 'admin');
userRoles.set('Bob', 'editor');
userRoles.set('Charlie', 'viewer');

// Uso do loop for...of para iterar sobre todos os elementos no Map
for (const [user, role] of userRoles) {
  // Exibição de usuários e seus papéis
  console.log(`${user}: ${role}`);
}