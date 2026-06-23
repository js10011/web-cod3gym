// Declaração da função assíncrona fetchDataAsync
async function fetchDataAsync() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulação de sucesso ou erro
            if (Math.random() > 0.5) {
                resolve({ id: 1, name: 'John Doe' });
            } else {
                reject(new Error('Failed to fetch data'));
            }
        }, 1000);
    });
}

// Declaração da função assíncrona loadDataAsync
async function loadDataAsync() {
    try {
        // Chamada da função fetchDataAsync e espera pelo resultado
        const data = await fetchDataAsync();
        // Exibe os dados no console em caso de sucesso
        console.log(data);
    } catch (error) {
        // Exibe a mensagem de erro no console em caso de falha
        console.error(error);
    }
}

// Chamada da função loadDataAsync para teste
loadDataAsync();