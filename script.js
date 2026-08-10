/* ==========================================
   TYPEMASTER
   JOGO DE VELOCIDADE DE DIGITAÇÃO
========================================== */


/* ELEMENTOS */

const textoElemento =
    document.getElementById("texto");

const entrada =
    document.getElementById("entrada");

const iniciar =
    document.getElementById("iniciar");

const novoTexto =
    document.getElementById("novoTexto");

const tempoElemento =
    document.getElementById("tempo");

const wpmElemento =
    document.getElementById("wpm");

const precisaoElemento =
    document.getElementById("precisao");

const moedasElemento =
    document.getElementById("moedas");

const pontosElemento =
    document.getElementById("pontos");

const sequenciaElemento =
    document.getElementById("sequencia");

const statusElemento =
    document.getElementById("status");

const resultado =
    document.getElementById("resultado");

const resultadoWpm =
    document.getElementById("resultadoWpm");

const resultadoPrecisao =
    document.getElementById("resultadoPrecisao");

const resultadoMoedas =
    document.getElementById("resultadoMoedas");

const mensagemResultado =
    document.getElementById("mensagemResultado");

const melhorPontuacao =
    document.getElementById("melhorPontuacao");

const melhorWpm =
    document.getElementById("melhorWpm");

const partidasElemento =
    document.getElementById("partidas");


/* ==========================================
   TEXTOS
========================================== */

const textos = [

    "A prática constante é o melhor caminho para melhorar sua velocidade de digitação.",

    "Aprender a digitar rapidamente ajuda você a realizar tarefas com mais eficiência.",

    "A tecnologia está presente em nossas vidas e saber utilizar o computador é uma habilidade importante.",

    "Quanto mais você pratica, maior será sua confiança e precisão ao digitar.",

    "O objetivo deste jogo é ajudar você a desenvolver velocidade sem perder a precisão.",

    "A concentração é uma das principais habilidades para conseguir uma boa velocidade de digitação.",

    "Nunca tenha pressa para aprender. Comece devagar e aumente sua velocidade aos poucos.",

    "Um bom digitador consegue escrever rapidamente mantendo poucos erros durante o processo.",

    "Treinar alguns minutos todos os dias pode fazer uma grande diferença no seu desempenho."

];


/* ==========================================
   DADOS DO JOGADOR
========================================== */

let dados = JSON.parse(
    localStorage.getItem("typeMaster")
) || {

    moedas: 0,

    pontos: 0,

    sequencia: 0,

    melhorPontuacao: 0,

    melhorWpm: 0,

    partidas: 0
};


/* ==========================================
   VARIÁVEIS DO JOGO
========================================== */

let textoAtual = "";

let tempo = 60;

let intervalo = null;

let jogando = false;

let inicio = null;


/* ==========================================
   SALVAR DADOS
========================================== */

function salvarDados() {

    localStorage.setItem(
        "typeMaster",
        JSON.stringify(dados)
    );
}


/* ==========================================
   ATUALIZAR INTERFACE
========================================== */

function atualizarInterface() {

    moedasElemento.textContent =
        dados.moedas;

    pontosElemento.textContent =
        dados.pontos;

    sequenciaElemento.textContent =
        dados.sequencia;

    melhorPontuacao.textContent =
        dados.melhorPontuacao;

    melhorWpm.textContent =
        dados.melhorWpm + " WPM";

    partidasElemento.textContent =
        dados.partidas;
}


/* ==========================================
   ESCOLHER TEXTO
========================================== */

function escolherTexto() {

    const indice =
        Math.floor(
            Math.random() * textos.length
        );

    textoAtual = textos[indice];

    mostrarTexto();
}


/* ==========================================
   MOSTRAR TEXTO
========================================== */

function mostrarTexto() {

    textoElemento.innerHTML = "";

    textoAtual.split("").forEach(
        (letra, index) => {

            const span =
                document.createElement("span");

            span.textContent = letra;

            if (index === 0) {

                span.classList.add("atual");
            }

            textoElemento.appendChild(span);
        }
    );
}


/* ==========================================
   COMEÇAR PARTIDA
========================================== */

function iniciarJogo() {

    if (jogando) {
        return;
    }

    jogando = true;

    tempo = 60;

    inicio = Date.now();

    entrada.disabled = false;

    entrada.value = "";

    entrada.focus();

    resultado.classList.add("hidden");

    iniciar.textContent =
        "⏱️ Partida em andamento...";

    iniciar.disabled = true;

    novoTexto.disabled = true;

    statusElemento.textContent =
        "Digitando...";

    tempoElemento.textContent =
        tempo;

    wpmElemento.textContent =
        "0";

    precisaoElemento.textContent =
        "100";


    intervalo = setInterval(
        atualizarTempo,
        1000
    );
}


/* ==========================================
   CRONÔMETRO
========================================== */

function atualizarTempo() {

    tempo--;

    tempoElemento.textContent =
        tempo;


    calcularEstatisticas();


    if (tempo <= 0) {

        finalizarJogo();
    }
}


/* ==========================================
   DIGITAÇÃO
========================================== */

entrada.addEventListener(
    "input",
    function () {

        if (!jogando) {
            return;
        }


        const digitado =
            entrada.value;


        const spans =
            textoElemento.querySelectorAll(
                "span"
            );


        let erros = 0;


        spans.forEach(
            (span, index) => {

                span.classList.remove(
                    "correto",
                    "errado",
                    "atual"
                );


                if (
                    index <
                    digitado.length
                ) {

                    if (
                        digitado[index] ===
                        textoAtual[index]
                    ) {

                        span.classList.add(
                            "correto"
                        );

                    } else {

                        span.classList.add(
                            "errado"
                        );

                        erros++;
                    }
                }


                if (
                    index ===
                    digitado.length
                ) {

                    span.classList.add(
                        "atual"
                    );
                }
            }
        );


        calcularEstatisticas();


        /*
        Se terminou o texto,
        ganha a partida.
        */

        if (
            digitado ===
            textoAtual
        ) {

            finalizarJogo();
        }
    }
);


/* ==========================================
   CALCULAR WPM E PRECISÃO
========================================== */

function calcularEstatisticas() {

    const digitado =
        entrada.value;


    const caracteresCorretos =
        contarCaracteresCorretos(
            digitado
        );


    const tempoDecorrido =
        Math.max(
            (Date.now() - inicio) / 1000,
            1
        );


    /*
    WPM é calculado considerando
    aproximadamente 5 caracteres
    por palavra.
    */

    const wpm =
        Math.round(
            (
                caracteresCorretos /
                5
            ) /
            (
                tempoDecorrido / 60
            )
        );


    let erros = 0;


    for (
        let i = 0;
        i < digitado.length;
        i++
    ) {

        if (
            digitado[i] !==
            textoAtual[i]
        ) {

            erros++;
        }
    }


    let precisao = 100;


    if (digitado.length > 0) {

        precisao =
            Math.round(
                (
                    (
                        digitado.length -
                        erros
                    ) /
                    digitado.length
                ) * 100
            );
    }


    wpmElemento.textContent =
        wpm;

    precisaoElemento.textContent =
        precisao;
}


/* ==========================================
   CONTAR CARACTERES CORRETOS
========================================== */

function contarCaracteresCorretos(
    digitado
) {

    let corretos = 0;


    for (
        let i = 0;
        i < digitado.length;
        i++
    ) {

        if (
            digitado[i] ===
            textoAtual[i]
        ) {

            corretos++;
        }
    }


    return corretos;
}


/* ==========================================
   FINALIZAR PARTIDA
========================================== */

function finalizarJogo() {

    if (!jogando) {
        return;
    }


    clearInterval(intervalo);

    jogando = false;


    entrada.disabled = true;

    iniciar.disabled = false;

    novoTexto.disabled = false;

    iniciar.textContent =
        "▶ Começar partida";


    statusElemento.textContent =
        "Partida concluída";


    calcularEstatisticas();


    const wpm =
        Number(
            wpmElemento.textContent
        );


    const precisao =
        Number(
            precisaoElemento.textContent
        );


    /*
    Verifica se o texto foi
    completamente digitado.
    */

    const venceu =
        entrada.value === textoAtual;


    let moedasGanhas = 0;

    let pontosGanhos = 0;


    if (venceu) {

        /*
        RECOMPENSA

        Base:
        10 moedas

        Bônus de velocidade:
        até 20 moedas

        Bônus de precisão:
        até 10 moedas
        */

        moedasGanhas =
            10 +
            Math.min(
                Math.floor(wpm / 10),
                20
            ) +
            Math.floor(
                precisao / 10
            );


        pontosGanhos =
            Math.round(
                wpm *
                (precisao / 100)
            ) * 10;


        dados.sequencia++;


        mensagemResultado.textContent =
            "🎉 Excelente! Você completou o desafio!";


    } else {

        /*
        Se acabou o tempo,
        ainda recebe uma pequena
        recompensa pelo esforço.
        */

        moedasGanhas =
            Math.max(
                1,
                Math.floor(
                    wpm / 10
                )
            );


        pontosGanhos =
            Math.round(
                wpm *
                (precisao / 100)
            );


        dados.sequencia = 0;


        mensagemResultado.textContent =
            "⏱️ O tempo acabou! Continue treinando.";
    }


    dados.moedas +=
        moedasGanhas;


    dados.pontos +=
        pontosGanhos;


    dados.partidas++;


    if (
        dados.pontos >
        dados.melhorPontuacao
    ) {

        dados.melhorPontuacao =
            dados.pontos;
    }


    if (
        wpm >
        dados.melhorWpm
    ) {

        dados.melhorWpm =
            wpm;
    }


    salvarDados();

    atualizarInterface();


    resultadoWpm.textContent =
        wpm;


    resultadoPrecisao.textContent =
        precisao;


    resultadoMoedas.textContent =
        "+" + moedasGanhas;


    resultado.classList.remove(
        "hidden"
    );
}


/* ==========================================
   NOVO TEXTO
========================================== */

novoTexto.addEventListener(
    "click",
    function () {

        if (jogando) {
            return;
        }

        escolherTexto();
    }
);


/* ==========================================
   BOTÃO INICIAR
========================================== */

iniciar.addEventListener(
    "click",
    iniciarJogo
);


/* ==========================================
   INICIALIZAÇÃO
========================================== */

escolherTexto();

atualizarInterface();