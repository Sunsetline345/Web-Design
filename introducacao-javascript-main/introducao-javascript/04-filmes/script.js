const tituloFilme = "aventura ex-pacial";
const classificacaoMinima = 12;
const idadeusuario = 14
const podeAssistir = idadeusuario >= classificacaoMinima;
console.log(podeAssistir);
document.getElementById("resultado").textContent = `${tituloFilme} (${classificacaoMinima} anos) - idade ${idadeusuario}: pode assistir? ${podeAssistir ? "pode" : "não pode"} assistir ao filme.`;