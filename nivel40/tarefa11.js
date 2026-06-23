class User {
    constructor(username, email) {
        this.username = username;
        this.email = email;
    }

    login() {
        console.log(`${this.username} has logged in`);
    }

    logout() {
        console.log(`${this.username} has logged out`);
    }
}

class Admin extends User {
    deleteUser(user) {
        console.log(`${this.username} deleted user ${user.username}`);
    }
}

class Guest extends User {
    requestAccess() {
        console.log(`${this.username} has requested access`);
    }
}

// Demonstração do funcionamento
const user = new User('user1', 'user1@example.com');
user.login();  // saída: user1 has logged in
user.logout(); // saída: user1 has logged out

const admin = new Admin('admin1', 'admin1@example.com');
admin.login();  // saída: admin1 has logged in
admin.deleteUser(user); // saída: admin1 deleted user user1
admin.logout(); // saída: admin1 has logged out

const guest = new Guest('guest1', 'guest1@example.com');
guest.login();  // saída: guest1 has logged in
guest.requestAccess(); // saída: guest1 has requested access
guest.logout(); // saída: guest1 has logged out