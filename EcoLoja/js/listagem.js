const lista = document.getElementById("all-products");
lista.innerHTML = produtos.map(criarCard).join("");
document.getElementById("product-count").textContent = `${produtos.length} produtos encontrados`;