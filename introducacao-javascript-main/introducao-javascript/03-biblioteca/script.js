let livros = 10;
livros -= 7; // 7 livros foram emprestados
livros += 2; // 2 foram devolvidos

console.log(livros);
document.getElementById("resultado").textContent = `A biblioteca possui ${livros} livros disponíveis.`;