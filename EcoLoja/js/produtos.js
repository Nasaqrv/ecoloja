const produtos = [
  {id:1,nome:"Garrafa reutilizável",categoria:"Reutilizáveis",preco:49.90,descricao:"Garrafa prática para levar água com você e diminuir o uso de copos descartáveis.",imagem:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",beneficios:["Ideal para o dia a dia","Fácil de transportar","Ajuda a reduzir descartáveis"]},
  {id:2,nome:"Ecobag de algodão",categoria:"Acessórios",preco:29.90,descricao:"Sacola reutilizável para compras, passeios e tarefas do cotidiano.",imagem:"https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=900&q=85",beneficios:["Reutilizável","Leve e versátil","Alternativa às sacolas descartáveis"]},
  {id:3,nome:"Copo reutilizável",categoria:"Reutilizáveis",preco:24.90,descricao:"Uma opção simples para substituir copos descartáveis em sua rotina.",imagem:"https://images.unsplash.com/photo-1514228742587-6b1558f7b5ab?auto=format&fit=crop&w=900&q=85",beneficios:["Prático para bebidas","Fácil de limpar","Pode ser usado muitas vezes"]},
  {id:4,nome:"Kit talheres portátil",categoria:"Acessórios",preco:34.90,descricao:"Leve seus próprios talheres e evite utensílios descartáveis fora de casa.",imagem:"https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?auto=format&fit=crop&w=900&q=85",beneficios:["Compacto para transportar","Útil em passeios","Ajuda a evitar descartáveis"]},
  {id:5,nome:"Caderno reciclado",categoria:"Papelaria",preco:19.90,descricao:"Caderno para anotações, estudos e ideias com uma proposta consciente.",imagem:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85",beneficios:["Para estudos e anotações","Visual natural","Escolha consciente de papelaria"]},
  {id:6,nome:"Escova de bambu",categoria:"Cuidados pessoais",preco:14.90,descricao:"Uma alternativa com cabo de bambu para sua rotina de cuidados pessoais.",imagem:"https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85",beneficios:["Cabo de bambu","Leve e simples","Alternativa para uso diário"]}
];
const formatarPreco = valor => valor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function criarCard(produto){
  return `<article class="product-card">
    <a href="detalhe.html?id=${produto.id}" aria-label="Ver ${produto.nome}">
      <div class="product-photo"><img src="${produto.imagem}" alt="${produto.nome}" loading="lazy"></div>
    </a>
    <div class="product-info"><span class="product-tag">${produto.categoria}</span>
      <h3>${produto.nome}</h3><p>${produto.descricao}</p>
      <div class="product-bottom"><span class="price">${formatarPreco(produto.preco)}</span>
      <a class="small-button" href="detalhe.html?id=${produto.id}">Ver detalhes →</a></div>
    </div>
  </article>`;
}
