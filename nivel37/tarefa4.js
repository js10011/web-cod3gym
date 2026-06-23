function setAndGetDateComponents() {
    // Criamos um objeto Date
    let date = new Date();
    
    // Definimos a data como 15 de janeiro de 2025
    date.setFullYear(2025);
    date.setMonth(0); // Janeiro é 0, pois os meses são numerados a partir de 0
    date.setDate(15);
    
    // Definimos o tempo como 12:30:45
    date.setHours(12);
    date.setMinutes(30);
    date.setSeconds(45);
    
    // Retornamos um objeto com os componentes da data
    return {
        year: date.getFullYear(),
        month: date.getMonth(), // Janeiro é 0
        day: date.getDate(),
        hours: date.getHours(),
        minutes: date.getMinutes(),
        seconds: date.getSeconds()
    };
}