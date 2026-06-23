//Criação do objeto
const product = {
    name: "Sample Product",
    price: 29.99,
};

//Adição do método
product.getProductInfo = function () {
    return `Product: ${this.name}, Price: $${this.price}`;
}

//Chamada do método
console.log(product.getProductInfo());