const botaoTema = document.getElementById("botaoTema");

botaoTema.addEventListener("click", () => {

    // Verificar se o usuário já tem um tema pré-definido
    const temaAtual = localStorage.getItem("tema");
    // Verificar qual o tema e inverter
    const novoTema = temaAtual === "dark" ? "light" : "dark";
    // Remover o tema anterior e adicionar o novo
    document.body.classList.remove("dark", "light");
    document.body.classList.add(novoTema);
    // Salvar as preferências no LocalStorage 
    localStorage.setItem("tema", novoTema);
    // Atualiza o tema do botão
    botaoTema.textContent = novoTema === "dark" ? '*' : ')'; 
});

document.addEventListener('DOMContentLoaded', () => {
    // Verificar se tem tema salvo
    const temaSalvo = localStorage.getItem("tema");

    // Se for dark, adiciona a classe e altera o botão
    if (temaSalvo === "dark") {
        document.body.classList.add("dark");
        botaoTema.textContent = '*';
    } else {
        // Caso contrário é light e o botão deve mudar para dark
        document.body.classList.add("light");
        botaoTema.textContent = ')';
    }
});
