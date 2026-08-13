// comentários em java script usam duas barras
// criar variáveis
// as variaveis guardam um valor de tipo diferente

const nomeDoce = "pudim"; // string
const precoDoce = 15.99 ; // number
const disponivel = false; // boolean

console.log(nomeDoce, precoDoce, disponivel);

document.getElementById("resultado").textContent=`O doce ${nomeDoce} custa R$ ${precoDoce.toFixed(2)} e está ${disponivel ? "disponível" : "indisponível"}.`;