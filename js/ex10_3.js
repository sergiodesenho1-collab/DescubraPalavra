//=====================================================
// DESCUBRA A PALAVRA
// ex10_3.js
// Cadastro de palavras
//=====================================================

//=====================================================
// Vetor global
//=====================================================
let palavras = [];

//=====================================================
// Recuperar dados do LocalStorage
//=====================================================
function carregarPalavras() {
  const dados = localStorage.getItem("palavras");

  if (dados) {
    palavras = JSON.parse(dados);
  }
}

//=====================================================
// Salvar no LocalStorage
//=====================================================
function salvarLocal() {
  localStorage.setItem("palavras", JSON.stringify(palavras));
}

//=====================================================
// Elementos da página
//=====================================================
const inPalavra = document.getElementById("inPalavra");

const inDica = document.getElementById("inDica");

const btnSalvar = document.getElementById("btnSalvar");

const mensagem = document.getElementById("mensagem");

//=====================================================
// Cadastrar palavra
//=====================================================
function cadastrarPalavra() {
  const palavra = inPalavra.value.trim().toUpperCase();

  const dica = inDica.value.trim();

  // Validação

  if (palavra === "") {
    mensagem.innerHTML = "⚠️ Digite uma palavra.";

    inPalavra.focus();

    return;
  }

  if (dica === "") {
    mensagem.innerHTML = "⚠️ Digite uma dica.";

    inDica.focus();

    return;
  }

  // Criando objeto

  const novaPalavra = {
    palavra: palavra,

    dica: dica,
  };

  // Adiciona no vetor

  palavras.push(novaPalavra);

  // Salva

  salvarLocal();

  mensagem.innerHTML = "✅ Palavra cadastrada com sucesso!";

  // Limpar campos

  inPalavra.value = "";

  inDica.value = "";

  inPalavra.focus();
}

//=====================================================
// Evento botão
//=====================================================
btnSalvar.addEventListener("click", cadastrarPalavra);

//=====================================================
// Inicialização
//=====================================================
carregarPalavras();
