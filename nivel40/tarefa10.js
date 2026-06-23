// Função canRun, adicionando o método run
function canRun(obj) {
    obj.run = function() {
        console.log("Running...");
    };
}

// Função canJump, adicionando o método jump
function canJump(obj) {
    obj.jump = function() {
        console.log("Jumping...");
    };
}

// Função construtora Athlete
function Athlete() {
    // Chamada das funções canRun e canJump para adicionar os métodos correspondentes
    canRun(this);
    canJump(this);
}

// Criação do objeto athlete
const athlete = new Athlete();

// Demonstração dos métodos run e jump
athlete.run(); // Saída: Running...
athlete.jump(); // Saída: Jumping...