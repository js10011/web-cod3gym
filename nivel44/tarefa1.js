// Conexão da biblioteca Axios
const axios = require('axios');

// Definição da função fetchTodo
const fetchTodo = () => {
    axios.get('https://jsonplaceholder.typicode.com/todos/1')
        .then(response => {
            // Tratamento de resposta bem-sucedida
            console.log(response.data);
        })
        .catch(error => {
            // Tratamento de erros
            console.error('Erro ao obter dados:', error.message);
        });
};

// Chamada da função
fetchTodo();