// Criação do objeto person
const person = {
    name: 'John Doe',
    age: 30,
    email: 'john.doe@example.com',
    country: 'USA'
};

// Desestruturação com o operador rest
const { name, age, ...restProperties } = person;

// Impressão do objeto restProperties no console
console.log(restProperties);