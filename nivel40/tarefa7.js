class Animal {
    makeSound() {
        console.log("Some generic animal sound");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof! Woof!");
    }
}

class Cat extends Animal {
    makeSound() {
        console.log("Meow! Meow!");
    }
}

function playWithAnimal(animal) {
    animal.makeSound();
}

// Criação de objetos Dog e Cat
const myDog = new Dog();
const myCat = new Cat();

// Teste do comportamento polimórfico
playWithAnimal(myDog);  // Saída esperada: "Woof! Woof!"
playWithAnimal(myCat);  // Saída esperada: "Meow! Meow!"