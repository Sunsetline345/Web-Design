const nomehospede = "João";
const valordiaria = 180;
const noites = 5;
const temdesconto = noites >= 5;
const fatordsconto = temdesconto ? 0.9 : 1;
const total = valordiaria * noites * fatordsconto;
console.log(total);
document.getElementById("resultado").textContent = `Reserva de ${nomehospede}: ${noites} noites - total: R$ ${total.toFixed(2)}`;