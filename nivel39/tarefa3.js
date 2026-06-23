// Criamos um objeto machine com um método start
const machine = {
    start: function() {
        console.log("Machine started");
    }
};

// Criamos um objeto robot, que herda de machine
const robot = Object.create(machine);

// Adicionamos o método stop no protótipo do objeto machine
machine.__proto__.stop = function() {
    console.log("Machine stopped");
};

// Chamamos o método stop no objeto robot
robot.stop();