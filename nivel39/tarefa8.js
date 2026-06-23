class User {
    constructor(username, email) {
        this.username = username;
        this.email = email;
    }

    getUsername() {
        return this.username;
    }

    getEmail() {
        return this.email;
    }
}

// Criação de instância da classe User
const user = new User('john_doe', 'john@example.com');

// Chamada dos métodos getUsername e getEmail
console.log(user.getUsername()); // Saída: john_doe
console.log(user.getEmail());    // Saída: john@example.com