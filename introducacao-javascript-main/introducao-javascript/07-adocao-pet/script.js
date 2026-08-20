const nomepet = "Bilu";
const vacinado = true;
const castrado = true;
const idademeses = 8;
const podeadotar = vacinado && castrado && idademeses >= 2;
const mensagem = podeadotar
    ? `O pet ${nomepet} está apto para adoção.`
    : `O pet ${nomepet} não está apto para adoção.`;
    
document.getElementById("resultado").textContent = mensagem;