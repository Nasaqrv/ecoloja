const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id")) || 1;
const produto = produtos.find(item => item.id === id);
const area = document.getElementById("product-detail");
if (!produto) {
  area.innerHTML = '<p>Produto não encontrado. <a href="produtos.html">Voltar à loja</a>.</p>';
} else {
  area.innerHTML = `
    <div class="detail-photo"><img src="${produto.imagem}" alt="${produto.nome}"></div>
    <div class="detail-copy">
      <span class="eyebrow">${produto.categoria.toUpperCase()}</span>
      <h1>${produto.nome}</h1>
      <p>${produto.descricao}</p>
      <div class="detail-price">${formatarPreco(produto.preco)}</div>
      <strong>Por que escolher este produto?</strong>
      <ul>${produto.beneficios.map(item => `<li>${item}</li>`).join("")}</ul>
      <button class="button" id="buy-button">Adicionar ao carrinho <span>＋</span></button>
      <p class="notice" id="buy-notice" role="status"></p>
    </div>`;
  document.getElementById("buy-button").addEventListener("click", () => {
    document.getElementById("buy-notice").textContent = "Produto adicionado! (Demonstração acadêmica)";
  });
}
