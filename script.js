// 1. Ouvir o evento de quando o usuário sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    // 2. Validar CEP
    if (!(cepInformado.length === 8)) return;

    // 3. Fazer busca no ViaCEP
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            // 3.2 Processamento da página
            if (!data.erro) {
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;

                // Salvar os dados atualizados automaticamente
                salvarNoStorage();
            } else {
                alert("CEP não encontrado.");
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP: ", error));
});

// Função para salvar os dados no localStorage
function salvarNoStorage() {
    const dados = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };

    localStorage.setItem("formCadastro", JSON.stringify(dados));
}

// Função para restaurar os dados do localStorage
function restaurarDoStorage() {
    const dadosSalvos = localStorage.getItem("formCadastro");
    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);

        document.getElementById("nome").value = dados.nome || "";
        document.getElementById("email").value = dados.email || "";
        document.getElementById("cep").value = dados.cep || "";
        document.getElementById("logradouro").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.cidade || "";
        document.getElementById("estado").value = dados.estado || "";
    }
}

// Restaurar quando a página carregar
document.addEventListener("DOMContentLoaded", restaurarDoStorage);

// Salvar sempre que algum campo mudar
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", salvarNoStorage);
});

// Salvar também quando enviar o formulário
document.getElementById("formCadastro").addEventListener("submit", (e) => {
    e.preventDefault();
    salvarNoStorage();
    alert("Usuário salvo com sucesso!");
});
