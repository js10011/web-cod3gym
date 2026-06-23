// Criamos o objeto organism com o método live
const organism = {
  live() {
    console.log("Living");
  }
};

// Criamos o objeto animal com o método move e definimos seu protótipo como organism
const animal = Object.create(organism);
animal.move = function() {
  console.log("Moving");
};

// Criamos o objeto bird com o método fly e definimos seu protótipo como animal
const bird = Object.create(animal);
bird.fly = function() {
  console.log("Flying");
};

// Chamamos os métodos live, move e fly no objeto bird
bird.live(); // Living
bird.move(); // Moving
bird.fly();  // Flying