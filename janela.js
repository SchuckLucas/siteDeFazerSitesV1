function gerarJanela(
  largura,
  altura,
  elementos,
  cor_background,
  posicaoX,
  posicaoY
) {
  const div_janela = document.createElement("div");
  div_janela.id = "janela";
  div_janela.className = "caixas";
  div_janela.style.width = largura + "px";
  div_janela.style.height = altura + "px";
  div_janela.style.backgroundColor = cor_background;
  div_janela.style.left = posicaoX + "px";
  div_janela.style.top = posicaoY + "px";

  for (const elemento of elementos) {
    div_janela.appendChild(elemento);
  }

  return div_janela;
}

export default gerarJanela;
