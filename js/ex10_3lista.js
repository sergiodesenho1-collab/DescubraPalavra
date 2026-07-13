//=====================================================
// DESCUBRA A PALAVRA
// ex10_3lista.js
// Lista de palavras
//=====================================================

let palavras = [];

//=====================================================
// Carregar LocalStorage
//=====================================================
function carregarDados() {
  const dados = localStorage.getItem("palavras");

  if (dados) {
    palavras = JSON.parse(dados);
  }
}

//=====================================================
// Elemento tabela
//=====================================================
const tabela = document.getElementById("tabelaPalavras");

//=====================================================
// Mostrar tabela
//=====================================================
function mostrarTabela() {
  tabela.innerHTML = "";

  if (palavras.length === 0) {
    tabela.innerHTML = `

        <tr>

            <td colspan="4"
            class="text-center">

            Nenhuma palavra cadastrada.

            </td>

        </tr>

        `;

    return;
  }

  for (let i = 0; i < palavras.length; i++) {
    tabela.innerHTML += `


        <tr>


            <td>
                ${i + 1}
            </td>



            <td>
                ${palavras[i].palavra}
            </td>



            <td>
                ${palavras[i].dica}
            </td>




            <td>


                <button

                class="btn btn-danger btn-sm"

                onclick="excluirPalavra(${i})">


                🗑️ Excluir


                </button>


            </td>


        </tr>



        `;
  }
}

//=====================================================
// Excluir palavra
//=====================================================
function excluirPalavra(indice) {
  const confirmar = confirm("Deseja excluir esta palavra?");

  if (!confirmar) {
    return;
  }

  palavras.splice(indice, 1);

  localStorage.setItem(
    "palavras",

    JSON.stringify(palavras),
  );

  mostrarTabela();
}

//=====================================================
// Inicialização
//=====================================================
carregarDados();

mostrarTabela();
