// Variáveis básicas
let valor = 0;
const maximo = 1200;

// Pega os elementos do HTML
const textoGraus = document.getElementById('texto-graus');
const barra = document.getElementById('barra');
const luz = document.getElementById('luz');
const botaoMais = document.getElementById('botaomais');
const botaoLimpar = document.getElementById('botaolimpar');

// Função que atualiza tudo na tela
function atualizarTela() {
    // Atualiza o texto com a temperatura atual
    textoGraus.innerText = valor + " °C";

    // Calcula o tamanho da barra em porcentagem
    let tamanho = (valor / maximo) * 100;
    barra.style.width = tamanho + "%";

    // Troca as cores dependendo do valor
    if (valor <= 800) {
        // Tudo Verde
        barra.style.backgroundColor = '#2ecc71';
        luz.style.backgroundColor = '#2ecc71';
        luz.style.boxShadow = '0 0 10px #2ecc71';
    } 
    else if (valor < maximo) {
        // Tudo Amarelo
        barra.style.backgroundColor = '#f1c40f';
        luz.style.backgroundColor = '#f1c40f';
        luz.style.boxShadow = '0 0 10px #f1c40f';
    } 
    else {
        // Tudo Vermelho
        barra.style.backgroundColor = '#e74c3c';
        luz.style.backgroundColor = '#e74c3c';
        luz.style.boxShadow = '0 0 10px #e74c3c';
    }

    // Trava ou destrava o botão de esquentar
    if (valor >= maximo) {
        botaoMais.disabled = true;
    } else {
        botaoMais.disabled = false;
    }
}

// O que acontece ao clicar no botão de esquentar
botaoMais.addEventListener('click', function() {
    if (valor < maximo) {
        valor = valor + 200;
        atualizarTela();
    }
});

// O que acontece ao clicar no botão de resfriar (reset)
botaoLimpar.addEventListener('click', function() {
    valor = 0;
    atualizarTela();
});

// Roda a função uma vez ao ligar a página para começar do zero
atualizarTela();