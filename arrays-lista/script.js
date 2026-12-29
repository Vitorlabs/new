const adicionar = document.querySelector("#adicionar");
const campo = document.querySelector("#campo");
const lista = document.querySelector("#lista");

adicionar.addEventListener("click", function() {
    if (campo.value.trim() === "") {
        return;
    }

    const novoItem = document.createElement("li");
    novoItem.textContent = campo.value;

    const botaoRemover = document.createElement("button");
    botaoRemover.classList.add("btn-remover");
    botaoRemover.textContent = "Remover";

    botaoRemover.addEventListener("click", function() {
        const confirmar = confirm("Deseja mesmo remover esta tarefa?");

        if (confirmar === true) {
            novoItem.remove();
        }
    });

    lista.appendChild(novoItem);

    novoItem.appendChild(botaoRemover);

    campo.value = "";
});