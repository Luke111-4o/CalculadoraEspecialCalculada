document.addEventListener("DOMContentLoaded", function() {
    const menu = document.createElement('div');
    menu.className = 'Menu';
    menu.innerHTML = `
        <button type="button" onclick="window.location.href='index.html'">Calculadora</button>
        <button type="button" onclick="window.location.href='Tabuada.html'">Tabuada</button>
        <button type="button" class="active" onclick="window.location.href='jogo.html'">NumberTest</button>
    `;
    document.body.prepend(menu);

    const somAcerto = new Audio('WinOpen.mp3');
    const somErro = new Audio('error.mp3');

    somAcerto.volume = 0.5;
    somErro.volume = 0.3;

    const input = document.createElement('input');
    input.type = 'number';
    input.className = 'game-input';
    input.placeholder = 'Digite seu palpite';
    document.body.appendChild(input);

    const btn = document.createElement('button');
    btn.className = 'game-btn';
    btn.textContent = 'Verificar Sorte';
    document.body.appendChild(btn);

    const resultadoDiv = document.createElement('div');
    resultadoDiv.className = 'resultado-box';
    resultadoDiv.textContent = 'Aguardando palpite...';
    document.body.appendChild(resultadoDiv);

    const selectDif = document.getElementById('dificuldade');
    let numeroSecreto = 0;
    let maximo = 2;
    let jogoTravado = false;

    const niveis = {
        'Criança': 2,
        'facil': 5,
        'medio': 7,
        'normal': 10,
        'dificil': 50,
        'impossivel': 1000000
    };

    function iniciarJogo() {
        const dificuldadeSelecionada = selectDif ? selectDif.value : 'normal';
        maximo = niveis[dificuldadeSelecionada] || 10;

        numeroSecreto = Math.floor(Math.random() * maximo) + 1;

        jogoTravado = false;
        input.disabled = false;
        btn.disabled = false;
        input.value = '';
        input.placeholder = `1 a ${maximo}`;
        resultadoDiv.className = 'resultado-box';
        resultadoDiv.textContent = 'Faça seu palpite!';
        input.focus();
    }

    function verificarPalpite() {
        if (jogoTravado) return;

        let palpite = parseInt(input.value);
        const dificuldadeAtual = selectDif ? selectDif.value : 'normal';

        if (isNaN(palpite)) {
            resultadoDiv.textContent = "Digite um número válido!";
            return;
        }

        if (palpite === numeroSecreto) {
            somAcerto.currentTime = 0;
            somAcerto.play().catch(() => { /* autoplay bloqueado até interação — ignore */ });

            resultadoDiv.textContent = `🌟 ACERTOU! Era o ${numeroSecreto}.`;
            resultadoDiv.className = 'resultado-box vitoria';

            if (dificuldadeAtual === 'Criança' || dificuldadeAtual === 'facil') {
                jogoTravado = true;
                input.disabled = true;
                btn.disabled = true;
                btn.textContent = "Mude a dificuldade para jogar de novo";
            } else {
                setTimeout(() => {
                    resultadoDiv.textContent = "Gerando novo número...";
                    setTimeout(iniciarJogo, 1000);
                }, 1500);
            }
            return;
        }

        somErro.currentTime = 0;
        somErro.play().catch(() => { /* autoplay bloqueado até interação — ignore */ });

        if (dificuldadeAtual === 'Criança') {
            resultadoDiv.textContent = "Errou! Tente de novo.";
            resultadoDiv.className = 'resultado-box erro';
        } else {
            let distancia = Math.abs(numeroSecreto - palpite);

            if (distancia <= 1 || (maximo > 20 && distancia < maximo * 0.05)) {
                resultadoDiv.textContent = "Quente demais!";
                resultadoDiv.className = 'resultado-box quente';
            } else if (distancia <= 3 || (maximo > 20 && distancia < maximo * 0.25)) {
                resultadoDiv.textContent = "Morno...";
                resultadoDiv.className = 'resultado-box morno';
            } else {
                resultadoDiv.textContent = "Está frio!";
                resultadoDiv.className = 'resultado-box frio';
            }
        }

        input.value = '';
        input.focus();
    }

    btn.addEventListener('click', verificarPalpite);

    if (selectDif) {
        selectDif.addEventListener('change', () => {
            btn.textContent = 'Verificar Sorte';
            iniciarJogo();
        });
    }

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') verificarPalpite();
    });

    iniciarJogo();
});
