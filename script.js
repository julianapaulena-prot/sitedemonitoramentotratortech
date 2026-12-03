
function verificarTemperatura() {

    const alerta = document.getElementById("alerta");
    const tempStatus = document.getElementById("tempStatus");
    const statusTexto = document.getElementById("statusTexto");
    const statusBolinha = document.getElementById("statusBolinha");

    // Cartão de temperatura da página Sensores
    const sensores = document.querySelectorAll(".sensor");

    if (sensores.length > 0) {

        const valorTemperatura = sensores[0].querySelector("strong");
        const statusTemperatura = sensores[0].querySelector("small");

        if (valorTemperatura) {
            valorTemperatura.textContent = temperatura + " °C";
        }

        if (statusTemperatura) {

            if (temperatura >= 100) {
                statusTemperatura.textContent = "Atenção";
                statusTemperatura.style.color = "#c93636";
            } else {
                statusTemperatura.textContent = "Normal";
                statusTemperatura.style.color = "#4e9b57";
            }
        }
    }

    // Alerta do Dashboard
    if (temperatura >= 100) {

        alerta.className = "alerta perigo";

        alerta.innerHTML = `
            <strong>⚠️ ALERTA DE TEMPERATURA</strong>
            <p>
                Temperatura do motor em ${temperatura} °C.
                Verifique o sistema de arrefecimento.
            </p>
        `;

        tempStatus.innerText = "Temperatura alta";
        tempStatus.style.color = "#c93636";

        statusTexto.innerText = "Atenção necessária";
        statusBolinha.style.color = "#c93636";

    } else {

        alerta.className = "alerta normal";

        alerta.innerHTML = `
            <strong>✓ Sistema normal</strong>
            <p>
                Nenhuma irregularidade detectada no momento.
            </p>
        `;

        tempStatus.innerText = "Normal";
        tempStatus.style.color = "#4e9b57";

        statusTexto.innerText = "Operando normalmente";
        statusBolinha.style.color = "#39a852";
    }
}
