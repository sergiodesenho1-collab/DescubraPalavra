//=====================================================
// DESCUBRA A PALAVRA
// ex10_3jogo.js
// Controle completo do jogo
//=====================================================

//=====================================================
// Variáveis globais
//=====================================================

let palavras = [];

let palavraSorteada = "";

let dicaAtual = "";

let palavraOculta = [];

let letrasTentadas = [];

let chances = 5;

let pontos = 0;

//=====================================================
// Elementos HTML
//=====================================================

const outPalavra = document.getElementById("palavra");

const outDica = document.getElementById("dica");

const inLetra = document.getElementById("letra");

const btnTentar = document.getElementById("btnTentar");

const btnDica = document.getElementById("btnDica");

const btnNovoJogo = document.getElementById("btnNovoJogo");

const outChances = document.getElementById("chances");

const outPontos = document.getElementById("pontos");

const imagem = document.getElementById("imagem");

const mensagem = document.getElementById("mensagem");

//=====================================================
// Banco de palavras
//=====================================================

function carregarPalavras() {
  palavras = [
    {
      palavra: "CACHORRO",
      dica: "Animal de estimação",
    },

    {
      palavra: "GATO",
      dica: "Animal que mia",
    },

    {
      palavra: "COMPUTADOR",
      dica: "Usado para programar",
    },

    {
      palavra: "TECLADO",
      dica: "Usado para digitar",
    },

    {
      palavra: "ESCOLA",
      dica: "Lugar onde estudamos",
    },

    {
      palavra: "FUTEBOL",
      dica: "Esporte com bola",
    },

    {
      palavra: "CARRO",
      dica: "Meio de transporte",
    },

    {
      palavra: "TELEFONE",
      dica: "Usado para comunicação",
    },

    {
      palavra: "ARVORE",
      dica: "Possui folhas",
    },

    {
      palavra: "BICICLETA",
      dica: "Possui duas rodas",
    },
  ];
}

//=====================================================
// Atualizar pontos
//=====================================================

function atualizarPontos() {
  outPontos.textContent = pontos;
}

//=====================================================
// Sortear palavra
//=====================================================

function sortearPalavra() {
  let indice = Math.floor(Math.random() * palavras.length);

  palavraSorteada = palavras[indice].palavra;

  dicaAtual = palavras[indice].dica;

  criarPalavraOculta();
}

//=====================================================
// Criar palavra escondida
//=====================================================

function criarPalavraOculta() {
  palavraOculta = [];

  for (let i = 0; i < palavraSorteada.length; i++) {
    palavraOculta.push("_");
  }

  mostrarPalavra();
}

//=====================================================
// Mostrar palavra
//=====================================================

function mostrarPalavra() {
  outPalavra.textContent = palavraOculta.join(" ");
}

//=====================================================
// Atualizar chances
//=====================================================

function atualizarChances() {
  let texto = "";

  for (let i = 0; i < chances; i++) {
    texto += "❤️";
  }

  outChances.textContent = texto;

  if (chances <= 3) {
    imagem.src = "img/medio.png";
  }

  if (chances <= 1) {
    imagem.src = "img/triste.png";
  }
}

//=====================================================
// Tentar letra
//=====================================================

function tentarLetra() {
  let letra = inLetra.value.toUpperCase();

  inLetra.value = "";

  if (letra === "") {
    mensagem.textContent = "Digite uma letra.";

    return;
  }

  if (letra.length > 1) {
    mensagem.textContent = "Digite apenas uma letra.";

    return;
  }

  if (letrasTentadas.includes(letra)) {
    mensagem.textContent = "Letra já usada.";

    return;
  }

  letrasTentadas.push(letra);

  let acertou = false;

  for (let i = 0; i < palavraSorteada.length; i++) {
    if (palavraSorteada[i] === letra) {
      palavraOculta[i] = letra;

      acertou = true;
    }
  }

  if (acertou) {
    pontos += 10;

    mensagem.textContent = "✅ Letra correta";
  } else {
    chances--;

    pontos -= 5;

    mensagem.textContent = "❌ Letra errada";
  }

  mostrarPalavra();

  atualizarChances();

  atualizarPontos();

  verificarResultado();
}

//=====================================================
// Mostrar dica
//=====================================================

function mostrarDica() {
  if (chances <= 1) {
    mensagem.textContent = "Sem chances suficientes";

    return;
  }

  chances--;

  pontos -= 30;

  outDica.textContent = dicaAtual;

  atualizarChances();

  atualizarPontos();
}

//=====================================================
// Verificar resultado
//=====================================================

function verificarResultado() {
  if (!palavraOculta.includes("_")) {
    pontos += 100;

    atualizarPontos();

    mensagem.innerHTML = "🏆 Você venceu!";

    btnTentar.disabled = true;

    btnDica.disabled = true;

    return;
  }

  if (chances <= 0) {
    mensagem.innerHTML = "😢 Perdeu! Palavra: " + palavraSorteada;

    outPalavra.textContent = palavraSorteada;

    btnTentar.disabled = true;

    btnDica.disabled = true;
  }
}

//=====================================================
// Novo jogo
//=====================================================

function novoJogo() {
  palavraSorteada = "";

  dicaAtual = "";

  palavraOculta = [];

  letrasTentadas = [];

  chances = 5;

  pontos = 0;

  mensagem.textContent = "";

  outDica.textContent = "?";

  outPalavra.textContent = "";

  btnTentar.disabled = false;

  btnDica.disabled = false;

  inLetra.value = "";

  imagem.src = "img/feliz.png";

  sortearPalavra();

  atualizarChances();

  atualizarPontos();
}

//=====================================================
// Eventos
//=====================================================

btnTentar.addEventListener("click", tentarLetra);

btnDica.addEventListener("click", mostrarDica);

btnNovoJogo.addEventListener("click", novoJogo);

//=====================================================
// Inicialização
//=====================================================

carregarPalavras();

sortearPalavra();

atualizarChances();

atualizarPontos();
