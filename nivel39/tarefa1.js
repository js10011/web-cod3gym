// Declaração do objeto parent com o método greet
const parent = {
  greet: function() {
    console.log("Hello from parent");
  }
};

// Criação do objeto child, que herda de parent usando a propriedade __proto__
const child = {
  __proto__: parent
};

// Chamada do método greet do objeto child
child.greet();