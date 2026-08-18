const pontos = 40;
const saldodegols = 5;
const venceuultimojogo = false;
const classificado = pontos >= 35 && (saldodegols> 0 || venceuultimojogo); // && = "e" lógico, || = "ou" lógico
console.log(classificado);
document.getElementById("resultado").textContent = `O time está classificado? ${classificado ? "sim" : "não"}.`;
