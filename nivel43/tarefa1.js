function runTimers() {
    // Timer para exibir a mensagem "Olá!" após 3 segundos
    setTimeout(() => {
        console.log("Olá!");
    }, 3000);

    // Timer de intervalo para exibir o horário atual a cada segundo
    let intervalId = setInterval(() => {
        let currentTime = new Date().toLocaleTimeString();
        console.log(currentTime);
    }, 1000);

    // Parar o timer de intervalo após 10 segundos
    setTimeout(() => {
        clearInterval(intervalId);
    }, 10000);
}

// Início de todos os timers ao executar a função
runTimers();