// Construtor Animal
function Animal(name, species) {
    this.name = name;
    this.species = species;
}

// Construtor Dog, que herda propriedades de Animal usando call
function Dog(name, species) {
    Animal.call(this, name, species);
}

// Adição do método bark no construtor Dog
Dog.prototype.bark = function() {
    console.log(`Woof! I'm ${this.name}, the ${this.species}`);
};

// Criação de uma instância de Dog
const myDog = new Dog('Buddy', 'dog');

// Verificação do funcionamento do método bark
myDog.bark(); // Saída: "Woof! I'm Buddy, the dog"