import gerarJanela from "./janela.js";
import gerarItens from "./itens.js";

const botao = document.getElementById("bt_adicionar");
const largura_janela = 600;
const altura_janela = 600;
let posicaoX_janela = window.innerWidth / 2 - largura_janela / 2;
let posicaoY_janela = window.innerHeight / 2 - altura_janela / 2;
let itens = gerarItens(
  ["h1", "h2", "p", "input", "button", "br", "img"],
  [
    "Título",
    "Subtítulo",
    "Parágrafo",
    "Campo de Inserção",
    "Botão",
    "Quebra de linha",
    "Imagem",
  ]
);
let elementos = extrairElementos();
let caixa_itens = criarJanela();
adicionarFuncoesDosItens();

botao.addEventListener("click", function () {
  if (caixa_itens.style.visibility == "visible") {
    caixa_itens.style.visibility = "hidden";
  } else {
    caixa_itens.style.visibility = "visible";
  }
});

window.addEventListener("resize", function () {
  posicaoX_janela = window.innerWidth / 2 - largura_janela / 2;
  posicaoY_janela = window.innerHeight / 2 - altura_janela / 2;

  if (caixa_itens) {
    caixa_itens.style.left = posicaoX_janela + "px";
    caixa_itens.style.top = posicaoY_janela + "px";
  }
});

function criarJanela() {
  const janela = gerarJanela(
    largura_janela,
    altura_janela,
    elementos,
    "#2C92B8",
    posicaoX_janela,
    posicaoY_janela
  );
  document.body.appendChild(janela);

  return janela;
}

function adicionarFuncoesDosItens() {
  for (const item of itens) {
    item.elemento.addEventListener("click", function () {
      const novoItem = document.createElement(item.tag_item);
      inserirElemento(novoItem);
    });
  }
}

function extrairElementos() {
  const elementos_extraidos = [];
  for (const item of itens) {
    elementos_extraidos.push(item.elemento);
  }

  return elementos_extraidos;
}

function inserirElemento(elemento) {
  switch (elemento.tagName.toLowerCase()) {
    case "p":
      elemento.innerHTML = prompt("Digite o que terá no parágrafo:");
      break;
    case "h1":
      elemento.innerHTML = prompt("Digite o que terá no título:");
      break;
    case "h2":
      elemento.innerHTML = prompt("Digite o que terá no subtítulo:");
      break;
    case "button":
      elemento.innerHTML = prompt("Digite o que terá no botão:");
      break;
    case "input":
      elemento.placeholder = prompt("Digite o que terá no campo de inserção:");
      break;
    case "img":
      elemento.src = prompt("Digite o caminho da imagem: ");
      break;
  }
  document.body.appendChild(elemento);
}
