//aritimética

const nomeSalgado = "coxinha"; // string
const preco = 2.59; // number
const quantidade = 10; // number
const total = preco * quantidade; // number

console.log(`Total: R$ ${total}`);

document.getElementById("resultado").textContent = `${quantidade} x R$ ${preco.toFixed(2)} = R$ ${total.toFixed(2)}`;