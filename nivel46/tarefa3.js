// Criação do objeto WebSocket utilizando o endereço ws://echo.websocket.org
const socket = new WebSocket('ws://echo.websocket.org');

// Manipulação do evento open
socket.addEventListener('open', function (event) {
    console.log('Conexão estabelecida');

    // Envio de mensagem após o estabelecimento da conexão
    socket.send('Hello WebSocket!');
});

// Manipulação do evento message
socket.addEventListener('message', function (event) {
    console.log('Mensagem do servidor:', event.data);
});

// Manipulação do evento error
socket.addEventListener('error', function (event) {
    console.error('Erro de conexão:', event);
});

// Manipulação do evento close
socket.addEventListener('close', function (event) {
    console.log('Conexão fechada');
});