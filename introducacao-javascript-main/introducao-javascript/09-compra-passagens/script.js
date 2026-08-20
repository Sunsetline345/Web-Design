const passageiro = "Márcio";
const idade = 15;
const temdesconto = idade < 18 || idade >= 60;
const passagem = 150;
const fatordesconto = temdesconto ? 0.5 : 1;
const total = passagem * fatordesconto;
console.log(total);
document.getElementById("resultado").textContent = `Passagem de ${passageiro}: R$ ${total.toFixed(2)}`;