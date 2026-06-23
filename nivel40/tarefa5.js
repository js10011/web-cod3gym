class Person {
    #name;
    #age;

    constructor(name, age) {
        this.#name = name;
        this.#age = age;
    }

    getName() {
        return this.#name;
    }

    getAge() {
        return this.#age;
    }

    setName(newName) {
        this.#name = newName;
    }

    setAge(newAge) {
        this.#age = newAge;
    }
}

// Criando uma instância da classe Person
const person = new Person('Alice', 30);

// Demonstrando o funcionamento dos métodos
console.log(person.getName()); // Alice
console.log(person.getAge());  // 30

person.setName('Bob');
person.setAge(40);

console.log(person.getName()); // Bob
console.log(person.getAge());  // 40

// Tentativa de acesso aos campos privados de fora da classe
console.log(person.#name); // Uncaught SyntaxError: Private field '#name' must be declared in an enclosing class
console.log(person.#age);  // Uncaught SyntaxError: Private field '#age' must be declared in an enclosing class