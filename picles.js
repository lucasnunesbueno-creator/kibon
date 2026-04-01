const express = require("express");
const app = express();
const porta = 8080;
app.get('/', (req, res) => {
    res.send("sorvete e bom");
});

app.get('/pedido', (req, res) => {
    let precocafe = 5.00;
    let total = 0
    for (i = 0; i <= 3; i++) {
        total = precocafe + precocafe;
    }
    // se preço total for maior que 30 desconto aplicado
    if (total >= 30) {
        total = total - 5
        console.log("Desconto Aplicado")
    } else {
        console.log("Desconto Nao Aplicado")
    res.send("pedindo cafe");
});

app.listen(porta, () => {

}); 
