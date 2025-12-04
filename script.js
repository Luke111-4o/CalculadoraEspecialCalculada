let historico = [];

function appendToDisplay(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculateResult() {
    let conta = document.getElementById('display').value;
    if (conta === '') return;

    let resultado = eval(conta);
    document.getElementById('display').value = resultado;

    historico.push(conta + " = " + resultado);
    atualizarHistorico();
}

function squareRoot() {
    let value = document.getElementById('display').value;
    if (value === '') return;
    let resultado = Math.sqrt(parseFloat(value));
    document.getElementById('display').value = resultado;

    historico.push("√" + value + " = " + resultado);
    atualizarHistorico();
}

function atualizarHistorico() {
    let area = document.querySelector('.Historico p');
    area.innerHTML = '';

    historico.forEach(item => {
        let linha = document.createElement('div');
        linha.textContent = item;
        area.appendChild(linha);
    });

    if (historico.length === 0) {
        area.innerHTML = 'Sem Calculos Realizados';
    }
}

document.querySelector('.Historico img[alt="Deletar"]').onclick = function () {
    historico = [];
    atualizarHistorico();
};
