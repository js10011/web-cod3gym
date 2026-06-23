// Declaração da classe Animal
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a noise.`);
  }
}

// Declaração da classe Predator, herdando Animal
class Predator extends Animal {
  hunt() {
    console.log(`${this.name} is hunting.`);
  }
}

// Criação de uma instância da classe Predator
const predator = new Predator('Lion');

// Chamada dos métodos speak e hunt para a instância da classe Predator
predator.speak(); // Saída: Lion makes a noise.
predator.hunt();  // Saída: Lion is hunting.