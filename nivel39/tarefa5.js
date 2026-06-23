// Declaramos o objeto animal com o método speak
const animal = {
  speak() {
    console.log("Animal speaks");
  }
};

// Criamos o objeto dog, que herda de animal
const dog = Object.create(animal);

// Sobrescrevemos o método speak no objeto dog
dog.speak = function() {
  console.log("Dog barks");
};

// Chamada do método speak no objeto animal
animal.speak(); // Animal speaks

// Chamada do método speak no objeto dog
dog.speak(); // Dog barks