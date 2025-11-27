// DADOS SIMULADOS (Para o vídeo não travar)
const produtosSimulados = [
  {
    id: "1",
    titulo: "Cesta de Verduras",
    categoria: "Verdura",
    preco: 45.00,
    imagem: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500"
  },
  {
    id: "2",
    titulo: "Tomates Orgânicos",
    categoria: "Legume",
    preco: 12.50,
    imagem: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500"
  },
  {
    id: "3",
    titulo: "Melancia Baby",
    categoria: "Fruta",
    preco: 20.00,
    imagem: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500"
  },
  {
    id: "4",
    titulo: "Alface Americana",
    categoria: "Verdura",
    preco: 5.90,
    imagem: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=500"
  }
];

function carregarProdutos() {
  const loading = document.getElementById('loading');
  const grid = document.getElementById('grid-produtos');

  // Simula um delay de rede para parecer profissional
  setTimeout(() => {
    loading.style.display = 'none';
    grid.innerHTML = ''; 

    produtosSimulados.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${prod.imagem}" class="card-img" alt="${prod.titulo}">
        <div class="card-body">
          <span class="tag">${prod.categoria}</span>
          <h3 class="card-title">${prod.titulo}</h3>
          <div class="card-price" id="preco-${prod.id}">R$ ${prod.preco.toFixed(2).replace('.', ',')}</div>
          <button onclick="abrirModal('${prod.id}', '${prod.titulo}', ${prod.preco})" class="btn-edit">
            Editar Produto
          </button>
        </div>
      `;
      grid.appendChild(card);
    });
  }, 800);
}

// Lógica do Modal (Simulada para o vídeo)
function abrirModal(id, titulo, preco) {
  document.getElementById('edit-id').value = id;
  document.getElementById('edit-titulo').value = titulo;
  document.getElementById('edit-preco').value = preco;
  document.getElementById('modal-editar').style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modal-editar').style.display = 'none';
}

function salvarEdicao() {
  const id = document.getElementById('edit-id').value;
  const novoPreco = parseFloat(document.getElementById('edit-preco').value);

  // Simula o salvamento
  alert("Sucesso! Produto atualizado no banco de dados.");

  // Atualiza visualmente na hora (para o vídeo ficar bonito)
  const precoElemento = document.getElementById(`preco-${id}`);
  if(precoElemento) {
    precoElemento.innerText = `R$ ${novoPreco.toFixed(2).replace('.', ',')}`;
  }

  fecharModal();
}

// Inicia
carregarProdutos();