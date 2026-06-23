async function delayedMessage(message, delay) {
  await new Promise(resolve => setTimeout(resolve, delay));
  return message;
}

// Demonstração do funcionamento da função
(async () => {
  const result = await delayedMessage("Hello, World!", 2000);
  console.log(result); // A mensagem será exibida no console após 2 segundos
})();