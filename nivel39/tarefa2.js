// Criação do objeto animal com o método speak
const animal = {
  speak: function() {
    console.log("Animal speaks");
  }
};

// Uso do Object.create para criar um objeto dog que herda de animal
const dog = Object.create(animal);

// Adição da propriedade name ao objeto dog
dog.name = 'Buddy';

// Reescrever o método speak para o objeto dog
dog.speak = function() {
  console.log(`${this.name} speaks`);
};

// Chamada do método speak para o objeto dog
dog.speak();  // Saída: "Buddy speaks"