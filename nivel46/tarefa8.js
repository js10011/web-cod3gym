function determineSeason(month) {
    let season;
    switch (month) {
        case 12:
        case 1:
        case 2:
            season = "inverno";
            break;
        case 3:
        case 4:
        case 5:
            season = "primavera";
            break;
        case 6:
        case 7:
        case 8:
            season = "verão";
            break;
        case 9:
        case 10:
        case 11:
            season = "outono";
            break;
        default:
            season = "Mês inválido"; // Se o mês não for de 1 a 12
    }
    return season;
}