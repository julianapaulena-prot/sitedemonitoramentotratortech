
/* =========================================
   TRACTORTECH 4.0
   Sistema de monitoramento de trator
========================================= */

let temperatura = 82;
let horimetro = 1248;
let combustivel = 68;
let rpm = 1800;

let grafico;


/* =========================================
   TROCAR PÁGINAS
========================================= */

function mostrarPagina(pagina, botao) {

    const paginas = document.querySelectorAll(".pagina");

    paginas.forEach(function(item) {
        item.classList.add("escondida");
    });

    document.getElementById(pagina).classList.remove("escondida");

    const botoes = document.querySelectorAll(".menu-btn");

    botoes.forEach(function(item) {
        item.classList.remove("active");
    });

    botao.classList.add("active");
}


/* =========================================
   GRÁFICO
========================================= */

const contexto = document
    .getElementById("graficoTemperatura")
    .getContext("2d");

grafico = new Chart(contexto, {

    type: "line",

    data: {

        labels: [
            "18:40",
            "18:42",
            "18:44",
            "18:46",
            "18:48",
            "Agora"
        ],

        datasets: [{

            label: "Temperatura °C",

            data: [
                76,
                78,
                80,
                79,
                82,
                82
            ],

            borderWidth: 3,

            tension: 0.4,

            fill: false

        }]

    },

    options: {

        responsive: true,

        plugins: {
            legend: {
                display: true
            }
        },

        scales: {

            y: {
                beginAtZero: false
            }

        }

    }

});


/* =========================================
   SIMULAR MONITORAMENTO
========================================= */

function simularMonitoramento() {

    temperatura += Math.floor(Math.random() * 7) - 3;

    if (temperatura < 75) {
        temperatura = 75;
    }

    if (temperatura > 108) {
        temperatura = 108;
    }

    horimetro += 1;

    combustivel -= 1;

    if (combustivel < 0) {
        combustivel = 0;
    }

    rpm = 1700 + Math.floor(Math.random() * 400);

    atualizarTela();

    atualizarGrafico();

    verificarTemperatura();

}


/* =========================================
   ATUALIZAR TELA
========================================= */

function atualizarTela() {

    document.getElementById("temperatura").innerText =
        temperatura;

    document.getElementById("sensorTemperatura").innerText =
        temperatura + " °C";

    document.getElementById("horimetro").innerText =
        horimetro;

    document.getElementById("combustivel").innerText =
        combustivel;

    document.getElementById("rpm").innerText =
        rpm;

    document.getElementById("sensorRPM").innerText =
        rpm + " RPM";

    let restante = 1250 - horimetro;

    if (restante < 0) {
        restante = 0;
    }

    document.getElementById("horasRestantes").innerText =
        restante + " horas";

}


/* =========================================
   VERIFICAR TEMPERATURA
   ATUALIZA DASHBOARD E SENSORES
========================================= */

function verificarTemperatura() {

    const alerta = document.getElementById("alerta");

    const tempStatus = document.getElementById("tempStatus");

    const statusTexto = document.getElementById("statusTexto");

    const statusBolinha = document.getElementById("statusBolinha");

    // Localiza o cartão de temperatura na página Sensores
    const sensores = document.querySelectorAll(".sensor");

    if (sensores.length > 0) {

        const valorTemperatura =
            sensores[0].querySelector("strong");

        const statusTemperatura =
            sensores[0].querySelector("small");

        if (valorTemperatura) {
            valorTemperatura.textContent =
                temperatura + " °C";
        }

        if (statusTemperatura) {

            if (temperatura >= 100) {

                statusTemperatura.textContent = "Atenção";

                statusTemperatura.style.color = "#c93636";

                if (valorTemperatura) {
                    valorTemperatura.style.color = "#c93636";
                }

            } else {

                statusTemperatura.textContent = "Normal";

                statusTemperatura.style.color = "#4e9b57";

                if (valorTemperatura) {
                    valorTemperatura.style.color = "";
                }

            }
        }
    }

    // Verifica o alerta do Dashboard
    if (temperatura >= 100) {

        if (alerta) {

            alerta.className = "alerta perigo";

            alerta.innerHTML = `
                <strong>⚠️ ALERTA DE TEMPERATURA</strong>
                <p>
                    Temperatura do motor em ${temperatura} °C.
                    Verifique o sistema de arrefecimento.
                </p>
            `;
        }

        if (tempStatus) {
            tempStatus.innerText = "Temperatura alta";
            tempStatus.style.color = "#c93636";
        }

        if (statusTexto) {
            statusTexto.innerText = "Atenção necessária";
        }

        if (statusBolinha) {
            statusBolinha.style.color = "#c93636";
        }

    } else {

        if (alerta) {

            alerta.className = "alerta normal";

            alerta.innerHTML = `
                <strong>✓ Sistema normal</strong>
                <p>
                    Nenhuma irregularidade detectada no momento.
                </p>
            `;
        }

        if (tempStatus) {
            tempStatus.innerText = "Normal";
            tempStatus.style.color = "#4e9b57";
        }

        if (statusTexto) {
            statusTexto.innerText = "Operando normalmente";
        }

        if (statusBolinha) {
            statusBolinha.style.color = "#39a852";
        }

    }

}


/* =========================================
   ATUALIZAR GRÁFICO
========================================= */

function atualizarGrafico() {

    let agora = new Date();

    let hora =
        agora.getHours() +
        ":" +
        String(agora.getMinutes()).padStart(2, "0");

    grafico.data.labels.push(hora);

    grafico.data.datasets[0].data.push(temperatura);

    if (grafico.data.labels.length > 8) {

        grafico.data.labels.shift();

        grafico.data.datasets[0].data.shift();

    }

    grafico.update();

}


/* =========================================
   SIMULAR ALERTA DE SEGURANÇA
========================================= */

function simularAlerta() {

    alert(
        "🚨 ALERTA DE SEGURANÇA\n\n" +
        "Foi detectada uma situação anormal no Trator TR-001.\n\n" +
        "Verifique a máquina imediatamente."
    );

}


/* =========================================
   REGISTRAR MANUTENÇÃO
========================================= */

function registrarManutencao() {

    const confirmacao = confirm(
        "Deseja registrar uma nova manutenção para o Trator TR-001?"
    );

    if (confirmacao) {

        alert(
            "✓ Manutenção registrada com sucesso!\n\n" +
            "O histórico do trator foi atualizado."
        );

    }

}


/* =========================================
   INICIALIZAÇÃO
========================================= */

// Atualiza os valores e verifica a temperatura
// assim que o site é aberto.

atualizarTela();

verificarTemperatura();


/* =========================================
   ATUALIZAÇÃO AUTOMÁTICA
========================================= */

// A simulação continua atualizando a cada 10 segundos.

setInterval(function() {

    simularMonitoramento();

}, 10000);
