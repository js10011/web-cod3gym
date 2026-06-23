// Perguntamos ao usuário se hoje é um dia de folga
const stringWeekend = prompt("Hoje é folga? (yes/no)");
let isWeekend = stringWeekend === 'yes';

// Perguntamos ao usuário se hoje é um feriado
const stringHoliday = prompt("Hoje é feriado? (yes/no)");
let isHoliday = stringHoliday === 'yes';

// Verificamos as condições e exibimos a mensagem correspondente
if (isWeekend || isHoliday) {
    console.log("Hoje é folga");
} else {
    console.log("Hoje é dia útil");
}