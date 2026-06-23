function createGreeting(greeting) {
    return function(name) {
        console.log(`${greeting}, ${name}!`);
    };
}

// Exemplo de uso:
const greetInEnglish = createGreeting("Hello");
greetInEnglish("Alice"); // Vai exibir: "Hello, Alice!"

const greetInSpanish = createGreeting("Hola");
greetInSpanish("Carlos"); // Vai exibir: "Hola, Carlos!"