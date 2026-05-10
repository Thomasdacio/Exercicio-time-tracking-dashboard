const botaoDiario = document.getElementById("daily");
const botaoSemanal = document.getElementById("weekly");
const botaoMensal = document.getElementById("monthly");
const tempoAtual = document.querySelectorAll("#tempo-atual");
const tempoAnterior = document.querySelectorAll("#tempo-anterior");
const titulos = document.querySelectorAll(".nome-atividade");

            /* <------ Dados ------> */

async function buscarDados() {
    try {
        const response = await fetch('./data.json');

        if (!response.ok) {
            throw new Error('Deu erro!');
        }

        const dados = await response.json();
        console.log(dados);

        dados.forEach(function (atividade, index) {
            titulos[index].textContent = atividade.title;
        })

        dados.forEach(function (horasAtual, index) {
            tempoAtual[index].textContent = `${horasAtual.timeframes.daily.current}hrs`;
        })

        dados.forEach(function (horasAnterior, index) {
            tempoAnterior[index].textContent = `Last Day - ${horasAnterior.timeframes.daily.previous}hrs`;
        })

        /* <------ Botão Diário ------> */

        botaoDiario.addEventListener("click", () => {
            botaoDiario.classList.add("ativo");

            dados.forEach(function (horasAtual, index) {
                tempoAtual[index].textContent = `${horasAtual.timeframes.daily.current}hrs`;
            })

            dados.forEach(function (horasAnterior, index) {
                tempoAnterior[index].textContent = `Last Day - ${horasAnterior.timeframes.daily.previous}hrs`;
            })

            if (botaoSemanal.classList.contains("ativo") || botaoMensal.classList.contains("ativo")) {
                botaoSemanal.classList.remove("ativo");
                botaoMensal.classList.remove("ativo");
            }
        })

        /* <------ Botão Semanal ------> */

        botaoSemanal.addEventListener("click", () => {
            botaoSemanal.classList.add("ativo");

            dados.forEach(function (horasAtual, index) {
                tempoAtual[index].textContent = `${horasAtual.timeframes.weekly.current}hrs`;
            })

            dados.forEach(function (horasAnterior, index) {

                tempoAnterior[index].textContent = `Last Week - ${horasAnterior.timeframes.weekly.previous}hrs`;
            })

            if (botaoDiario.classList.contains("ativo") || botaoMensal.classList.contains("ativo")) {
                botaoDiario.classList.remove("ativo");
                botaoMensal.classList.remove("ativo");
            }
        })

        /* <------ Botão Mensal ------> */

        botaoMensal.addEventListener("click", () => {
            botaoMensal.classList.add("ativo");

            dados.forEach(function (horasAtual, index) {
                tempoAtual[index].textContent = `${horasAtual.timeframes.monthly.current}hrs`;
            })

            dados.forEach(function (horasAnterior, index) {

                tempoAnterior[index].textContent = `Last Month - ${horasAnterior.timeframes.monthly.previous}hrs`;
            })

            if (botaoDiario.classList.contains("ativo") || botaoSemanal.classList.contains("ativo")) {
                botaoDiario.classList.remove("ativo");
                botaoSemanal.classList.remove("ativo");
            }
        })

    } catch (erro) {
        console.log('Erro ao buscar dados:', erro);
    }
}

buscarDados();







