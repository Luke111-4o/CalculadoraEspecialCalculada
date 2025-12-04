document.addEventListener("DOMContentLoaded", function() {
    const inputDisplay = document.getElementById('display');
    const botaoGerar = document.querySelector('button[type="Gerar_Tabuada"]');
    const botaoLimpar = document.querySelector('button[type="Clear"]'); // botão Limpar (adicionado)
    const tabela = document.querySelector('table');

    inputDisplay.removeAttribute('disabled');
    inputDisplay.type = "number";
    inputDisplay.placeholder = "Ex:9";

    function limparTabela() {
        const linhas = tabela.querySelectorAll('tr');
        for (let i = 1; i < linhas.length; i++) {
            linhas[i].remove();
        }
    }

    
    limparTabela();

    function criarTabuada() {
        let valor = Number(inputDisplay.value);

        if (inputDisplay.value.length === 0) {
            alert("Digite um número!");
            return;
        }

        limparTabela();

        for (let i = 1; i <= 10; i++) {
            let resultado = valor * i;
            let linha = document.createElement('tr');
            let tdOperacao = document.createElement('td');
            let tdResultado = document.createElement('td');

            tdOperacao.textContent = `${valor} x ${i}`;
            tdResultado.textContent = resultado;

            linha.appendChild(tdOperacao);
            linha.appendChild(tdResultado);
            tabela.appendChild(linha);
        }
    }

    botaoGerar.addEventListener('click', criarTabuada);

    inputDisplay.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            criarTabuada();
        }
    });

    
    if (botaoLimpar) {
        botaoLimpar.addEventListener('click', function(e) {
            e.preventDefault(); 
            limparTabela();
        });
    }
});
