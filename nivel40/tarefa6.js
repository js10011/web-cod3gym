class Car {
    // Campos privados
    #brand;
    #model;

    constructor(brand, model) {
        this.#brand = brand;
        this.#model = model;
    }

    // Métodos de acesso aos campos privados
    getBrand() {
        return this.#brand;
    }

    getModel() {
        return this.#model;
    }

    // Métodos de modificação dos campos privados
    setBrand(newBrand) {
        this.#brand = newBrand;
        this.#logChange('brand', newBrand);
    }

    setModel(newModel) {
        this.#model = newModel;
        this.#logChange('model', newModel);
    }

    // Método privado para registrar alterações
    #logChange(field, newValue) {
        console.log(`O ${field} foi alterado para ${newValue}`);
    }
}

// Demonstração do funcionamento dos métodos
const myCar = new Car('Toyota', 'Corolla');
console.log(myCar.getBrand()); // Toyota
console.log(myCar.getModel()); // Corolla

myCar.setBrand('Honda');
myCar.setModel('Civic');

console.log(myCar.getBrand()); // Honda
console.log(myCar.getModel()); // Civic

// Tentativa de chamar o método privado de fora
myCar.#logChange('brand', 'Ford'); // SyntaxError: Private field '#logChange' must be declared in an enclosing class