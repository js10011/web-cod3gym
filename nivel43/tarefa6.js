function loadResource(shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject('Erro ao carregar o recurso');
            } else {
                resolve('Recurso carregado com sucesso');
            }
        }, 1000);
    });
}

loadResource()
    .then(result => {
        console.log(result);
        return loadResource(true);
    })
    .then(result => {
        console.log(result);
        return loadResource();
    })
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.error('Ocorreu um erro:', error);
    })
    .finally(() => {
        console.log('Finalização da cadeia de promises');
    });