const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const idade = document.getElementById("idade").value;
    const erro = document.getElementById("erro");

    if (nome === "") {
        event.preventDefault();
        erro.textContent = "Erro: o nome não pode estar vazio.";
        return;
    }

    if (!email.includes("@")) {
        event.preventDefault();
        erro.textContent = "Erro: o email deve conter @.";
        return;
    }

    if (idade <= 0 || idade === "") {
        event.preventDefault();
        erro.textContent = "Erro: a idade deve ser maior que 0.";
        return;
    }

    erro.textContent = "";
    alert("Formulário enviado com sucesso!");
});
