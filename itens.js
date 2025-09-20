function gerarItens(tags_itens, contenteudos_itens) {
  let lista_itens = [];

  for (const index in tags_itens) {
    const item = new Item(document.createElement("button"), tags_itens[index]);
    item.elemento.innerHTML = contenteudos_itens[index];
    item.elemento.className = "itens";
    lista_itens.push(item);
  }

  return lista_itens;
}

function Item(elemento, tag_item) {
  this.elemento = elemento;
  this.tag_item = tag_item;
}

export default gerarItens;
