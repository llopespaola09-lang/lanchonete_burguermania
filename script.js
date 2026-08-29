/**
 * ==========================================================================
 * BURGUER MANIA - SCRIPT PRINCIPAL (script.js)
 * ==========================================================================
 * Este arquivo gerencia:
 * 1. Base de dados de produtos (Array de Objetos)
 * 2. Renderização dinâmica do cardápio com filtros por categoria
 * 3. População dinâmica do formulário de pedidos
 * 4. Controles de quantidade [- 1 +]
 * 5. Gerenciamento do carrinho de compras e resumo de valores
 * 6. Função salvarPedido() com validação e envio estruturado
 * 7. Menu responsivo e interações visuais
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. DADOS DOS PRODUTOS (CARDÁPIO)
// Preparado para no futuro ser alimentado por uma API ou banco de dados
// --------------------------------------------------------------------------
const produtos = [
  {
    id: 1,
    nome: "Mania Bacon Artesanal",
    categoria: "lanches",
    categoriaNome: "Lanches",
    descricao: "Pão brioche selado na manteiga, blend artesanal 180g, queijo cheddar derretido, fatias crocantes de bacon e maionese defumada da casa.",
    preco: 34.90,
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    badge: "Mais Pedido"
  },
  {
    id: 2,
    nome: "Classic Smash Cheese",
    categoria: "lanches",
    categoriaNome: "Lanches",
    descricao: "Dois smash burgers de 90g ultra prensados com crostinha perfeita, queijo prato duplo, picles artesanal e molho especial Mania.",
    preco: 28.50,
    imagem: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80",
    badge: "Tradicional"
  },
  {
    id: 3,
    nome: "Gran Gorgonzola & Cebola",
    categoria: "lanches",
    categoriaNome: "Lanches",
    descricao: "Pão australiano, suculento blend 180g, creme aveludado de gorgonzola, cebola caramelizada e rúcula fresca selecionada.",
    preco: 36.90,
    imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80",
    badge: "Gourmet"
  },
  {
    id: 4,
    nome: "Chicken Crispy Mania",
    categoria: "lanches",
    categoriaNome: "Lanches",
    descricao: "Sobrecoxa de frango empanada super crocante, queijo muçarela, alface americana, tomate fresco e maionese de ervas finas.",
    preco: 29.90,
    imagem: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80",
    badge: "Crocante"
  },
  {
    id: 5,
    nome: "Batata Rústica com Alecrim",
    categoria: "porcoes",
    categoriaNome: "Porções",
    descricao: "Batatas cortadas à mão temperadas com alecrim fresco, alho confitado e sal grosso marinho. Acompanha maionese verde da casa.",
    preco: 22.00,
    imagem: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    badge: "Crocante"
  },
  {
    id: 6,
    nome: "Batata Cheddar & Bacon Bites",
    categoria: "porcoes",
    categoriaNome: "Porções",
    descricao: "Porção generosa de batatas fritas onduladas cobertas com creme de queijo cheddar artesanal e cubinhos dourados de bacon.",
    preco: 27.90,
    imagem: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80",
    badge: "Favorito"
  },
  {
    id: 7,
    nome: "Onion Rings Empanadas",
    categoria: "porcoes",
    categoriaNome: "Porções",
    descricao: "Anéis de cebola selecionados, empanados em massa temperada e fritos até atingir dourado perfeito. Acompanha molho barbecue.",
    preco: 21.00,
    imagem: "https://images.unsplash.com/photo-1639024471287-032f6670584e?auto=format&fit=crop&w=600&q=80",
    badge: "Petisco"
  },
  {
    id: 8,
    nome: "Milkshake Doce de Leite & Flor de Sal",
    categoria: "sobremesas",
    categoriaNome: "Sobremesas",
    descricao: "Sorvete artesanal de creme batido com doce de leite caseiro, toque de flor de sal e generosa camada de chantilly.",
    preco: 19.90,
    imagem: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    badge: "Refrescante"
  },
  {
    id: 9,
    nome: "Brownie Quentinho com Gelato",
    categoria: "sobremesas",
    categoriaNome: "Sobremesas",
    descricao: "Brownie de chocolate meio amargo 70% cacau servido quente com bola de sorvete de baunilha e calda cremosa de avelã.",
    preco: 21.50,
    imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    badge: "Imperdível"
  },
  {
    id: 10,
    nome: "Refrigerante Artesanal Citrus 400ml",
    categoria: "bebidas",
    categoriaNome: "Bebidas",
    descricao: "Soda artesanal gaseificada naturalmente com sumo de limão siciliano, xarope de tangerina e folhas de hortelã.",
    preco: 12.00,
    imagem: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    badge: "Artesanal"
  },
  {
    id: 11,
    nome: "Suco Natural de Laranja 500ml",
    categoria: "bebidas",
    categoriaNome: "Bebidas",
    descricao: "Feito na hora com laranjas frescas selecionadas, 100% puro e sem conservantes.",
    preco: 10.50,
    imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
    badge: "100% Natural"
  },
  {
    id: 12,
    nome: "Cerveja Artesanal IPA 500ml",
    categoria: "bebidas",
    categoriaNome: "Bebidas",
    descricao: "Cerveja artesanal com amargor equilibrado e notas cítricas marcantes, harmonização ideal com hambúrgueres encorpados.",
    preco: 18.00,
    imagem: "https://images.unsplash.com/photo-1608278049052-a5e2f759c5d1?auto=format&fit=crop&w=600&q=80",
    badge: "Premium"
  }
];

// --------------------------------------------------------------------------
// 2. ESTADO DA APLICAÇÃO (CARRINHO E DADOS)
// --------------------------------------------------------------------------
let carrinho = [];
let quantidadeAtual = 1;
let categoriaAtiva = "todos";

// --------------------------------------------------------------------------
// 3. INICIALIZAÇÃO AO CARREGAR O DOM
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderizarCardapio("todos");
  popularSelectProdutos();
  configurarEventosQuantidade();
  configurarFiltrosCategorias();
  configurarMascaraTelefone();
  configurarMenuMobile();
  configurarFormularioPedido();
});

// --------------------------------------------------------------------------
// 4. FUNÇÃO: FORMATAR MOEDA BRASILEIRA (R$)
// --------------------------------------------------------------------------
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// --------------------------------------------------------------------------
// 5. FUNÇÃO: RENDERIZAR O CARDÁPIO DINAMICAMENTE
// --------------------------------------------------------------------------
function renderizarCardapio(categoria = "todos") {
  const container = document.getElementById("cardapio-grid");
  if (!container) return;

  // Filtragem dos produtos por categoria
  const produtosFiltrados = categoria === "todos" 
    ? produtos 
    : produtos.filter(item => item.categoria === categoria);

  container.innerHTML = "";

  if (produtosFiltrados.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #6B7280;">
        <p>Nenhum item encontrado nesta categoria.</p>
      </div>
    `;
    return;
  }

  // Criação dos cards de produto
  produtosFiltrados.forEach(produto => {
    const card = document.createElement("article");
    card.className = "card-produto";
    card.setAttribute("id", `produto-${produto.id}`);

    card.innerHTML = `
      <div class="card-produto-img-box">
        <img 
          src="${produto.imagem}" 
          alt="${produto.nome}" 
          class="card-produto-img" 
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'"
        />
        ${produto.badge ? `<span class="card-badge">${produto.badge}</span>` : ""}
        <span class="card-categoria-tag">${produto.categoriaNome}</span>
      </div>
      <div class="card-produto-corpo">
        <div class="card-produto-topo">
          <h3 class="card-produto-nome">${produto.nome}</h3>
          <span class="card-produto-preco">${formatarMoeda(produto.preco)}</span>
        </div>
        <p class="card-produto-desc">${produto.descricao}</p>
        <button 
          type="button" 
          class="btn-adicionar-card" 
          id="btn-pedir-${produto.id}"
          onclick="selecionarProdutoNoFormulario(${produto.id})"
          title="Adicionar ${produto.nome} ao formulário"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          Pedir este item
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

// --------------------------------------------------------------------------
// 6. FUNÇÃO: POPULAR O SELECT DE PRODUTOS NO FORMULÁRIO
// Carrega dinamicamente os produtos a partir do mesmo array de dados
// --------------------------------------------------------------------------
function popularSelectProdutos() {
  const select = document.getElementById("select-produto");
  if (!select) return;

  // Limpa opções anteriores mantendo o placeholder
  select.innerHTML = '<option value="" disabled selected>Selecione um produto do cardápio...</option>';

  // Agrupamento por categoria para melhor organização do select
  const categorias = {
    lanches: "🍔 Lanches & Hambúrgueres",
    porcoes: "🍟 Porções & Acompanhamentos",
    sobremesas: "🍨 Sobremesas & Doces",
    bebidas: "🥤 Bebidas & Sucos"
  };

  Object.keys(categorias).forEach(catChave => {
    const itensCat = produtos.filter(p => p.categoria === catChave);
    if (itensCat.length > 0) {
      const optgroup = document.createElement("optgroup");
      optgroup.label = categorias[catChave];

      itensCat.forEach(prod => {
        const option = document.createElement("option");
        option.value = prod.id;
        option.textContent = `${prod.nome} — ${formatarMoeda(prod.preco)}`;
        optgroup.appendChild(option);
      });

      select.appendChild(optgroup);
    }
  });
}

// --------------------------------------------------------------------------
// 7. FUNÇÃO: CONTROLES DE QUANTIDADE [-] 1 [+]
// --------------------------------------------------------------------------
function configurarEventosQuantidade() {
  const btnDiminuir = document.getElementById("btn-diminuir-qtd");
  const btnAumentar = document.getElementById("btn-aumentar-qtd");
  const inputQtd = document.getElementById("input-quantidade");

  if (!btnDiminuir || !btnAumentar || !inputQtd) return;

  btnDiminuir.addEventListener("click", () => {
    if (quantidadeAtual > 1) {
      quantidadeAtual--;
      inputQtd.value = quantidadeAtual;
    }
  });

  btnAumentar.addEventListener("click", () => {
    if (quantidadeAtual < 99) {
      quantidadeAtual++;
      inputQtd.value = quantidadeAtual;
    }
  });
}

// --------------------------------------------------------------------------
// 8. FUNÇÃO: SELECIONAR PRODUTO DIRETO DO CARDÁPIO
// Ao clicar em um card do cardápio, seleciona o item no form e rola a tela
// --------------------------------------------------------------------------
function selecionarProdutoNoFormulario(produtoId) {
  const select = document.getElementById("select-produto");
  const secaoPedido = document.getElementById("faca-seu-pedido");

  if (select) {
    select.value = produtoId;
    // Dispara evento de alteração visual se necessário
    select.classList.add("destaque-selecao");
    setTimeout(() => select.classList.remove("destaque-selecao"), 1000);
  }

  if (secaoPedido) {
    secaoPedido.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// --------------------------------------------------------------------------
// 9. FUNÇÃO: ADICIONAR ITEM AO CARRINHO/RESUMO
// --------------------------------------------------------------------------
function adicionarAoCarrinho(event) {
  if (event) event.preventDefault();

  const select = document.getElementById("select-produto");
  const obsInput = document.getElementById("input-observacoes");
  const produtoId = parseInt(select.value, 10);

  if (!produtoId || isNaN(produtoId)) {
    alert("Por favor, selecione um produto do cardápio antes de adicionar!");
    select.focus();
    return;
  }

  const produto = produtos.find(p => p.id === produtoId);
  if (!produto) return;

  const observacoes = obsInput ? obsInput.value.trim() : "";
  const subtotal = produto.preco * quantidadeAtual;

  // Cria o item para o carrinho
  const novoItem = {
    idUnico: Date.now() + Math.random(),
    produtoId: produto.id,
    nome: produto.nome,
    precoUnitario: produto.preco,
    quantidade: quantidadeAtual,
    observacoes: observacoes,
    subtotal: subtotal
  };

  carrinho.push(novoItem);

  // Atualiza o resumo visual e badges
  atualizarResumoCarrinho();

  // Reseta campos temporários (mantém nome e telefone do cliente para conveniência)
  select.value = "";
  if (obsInput) obsInput.value = "";
  quantidadeAtual = 1;
  const inputQtd = document.getElementById("input-quantidade");
  if (inputQtd) inputQtd.value = 1;

  // Feedback suave
  const btnAdd = document.getElementById("btn-adicionar-pedido");
  if (btnAdd) {
    const textoOriginal = btnAdd.innerHTML;
    btnAdd.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      Adicionado com sucesso!
    `;
    btnAdd.style.backgroundColor = "#16A34A";
    setTimeout(() => {
      btnAdd.innerHTML = textoOriginal;
      btnAdd.style.backgroundColor = "";
    }, 1500);
  }
}

// --------------------------------------------------------------------------
// 10. FUNÇÃO: ATUALIZAR RESUMO VISUAL DO PEDIDO E TOTAIS
// --------------------------------------------------------------------------
function atualizarResumoCarrinho() {
  const containerItens = document.getElementById("resumo-itens-lista");
  const totalValorElem = document.getElementById("resumo-total-valor");
  const totalItensElem = document.getElementById("resumo-total-itens");
  const badgeTopo = document.getElementById("badge-carrinho-topo");
  const btnEnviar = document.getElementById("btn-enviar-pedido");

  if (!containerItens) return;

  if (carrinho.length === 0) {
    containerItens.innerHTML = `
      <div class="carrinho-vazio-aviso">
        <div class="carrinho-vazio-icone">🛒</div>
        <p>Seu pedido está vazio no momento.</p>
        <small style="display:block; margin-top: 4px; color:#9CA3AF;">Escolha os itens ao lado e clique em "Adicionar ao pedido".</small>
      </div>
    `;
    if (totalValorElem) totalValorElem.textContent = "R$ 0,00";
    if (totalItensElem) totalItensElem.textContent = "0 itens";
    if (badgeTopo) badgeTopo.textContent = "0";
    if (btnEnviar) btnEnviar.disabled = true;
    return;
  }

  containerItens.innerHTML = "";
  let totalGeral = 0;
  let totalQuantidade = 0;

  carrinho.forEach((item, index) => {
    totalGeral += item.subtotal;
    totalQuantidade += item.quantidade;

    const itemDiv = document.createElement("div");
    itemDiv.className = "item-carrinho";
    itemDiv.innerHTML = `
      <div class="item-carrinho-info">
        <div class="item-carrinho-nome">${item.quantidade}x ${item.nome}</div>
        ${item.observacoes ? `<div class="item-carrinho-obs">Obs: ${item.observacoes}</div>` : ""}
        <div class="item-carrinho-calc">${formatarMoeda(item.subtotal)} <small style="opacity:0.8;">(${formatarMoeda(item.precoUnitario)} un.)</small></div>
      </div>
      <button 
        type="button" 
        class="btn-remover-item" 
        title="Remover item" 
        onclick="removerItemDoCarrinho(${index})"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
        </svg>
      </button>
    `;

    containerItens.appendChild(itemDiv);
  });

  if (totalValorElem) totalValorElem.textContent = formatarMoeda(totalGeral);
  if (totalItensElem) totalItensElem.textContent = `${totalQuantidade} ${totalQuantidade === 1 ? 'item' : 'itens'}`;
  if (badgeTopo) badgeTopo.textContent = totalQuantidade.toString();
  if (btnEnviar) btnEnviar.disabled = false;
}

// --------------------------------------------------------------------------
// 11. FUNÇÃO: REMOVER ITEM DO CARRINHO
// --------------------------------------------------------------------------
function removerItemDoCarrinho(index) {
  if (index >= 0 && index < carrinho.length) {
    carrinho.splice(index, 1);
    atualizarResumoCarrinho();
  }
}

// --------------------------------------------------------------------------
// 12. FUNÇÃO OBRIGATÓRIA: salvarPedido
// Chamada ao enviar o formulário para processar e registrar o pedido
// --------------------------------------------------------------------------
function salvarPedido(event) {
  if (event) event.preventDefault();

  const nomeInput = document.getElementById("input-nome");
  const telefoneInput = document.getElementById("input-telefone");

  const nome = nomeInput ? nomeInput.value.trim() : "";
  const telefone = telefoneInput ? telefoneInput.value.trim() : "";

  // Validação dos dados do cliente
  if (!nome) {
    alert("Por favor, preencha o seu nome para identificação do pedido.");
    if (nomeInput) nomeInput.focus();
    return false;
  }

  if (!telefone || telefone.length < 10) {
    alert("Por favor, informe um número de WhatsApp/Telefone válido para contato.");
    if (telefoneInput) telefoneInput.focus();
    return false;
  }

  // Validação dos itens do pedido
  if (carrinho.length === 0) {
    // Se o cliente selecionou um produto no select mas esqueceu de clicar em adicionar
    const select = document.getElementById("select-produto");
    const produtoId = parseInt(select ? select.value : "0", 10);

    if (produtoId && !isNaN(produtoId)) {
      adicionarAoCarrinho();
    } else {
      alert("Seu pedido está vazio! Escolha pelo menos um item do cardápio e clique em 'Adicionar ao pedido'.");
      if (select) select.focus();
      return false;
    }
  }

  // Cálculo do total final
  const totalGeral = carrinho.reduce((acumulado, item) => acumulado + item.subtotal, 0);

  // Criação do objeto estruturado do pedido (pronto para envio a API ou banco)
  const pedidoFinalizado = {
    numeroPedido: Math.floor(100000 + Math.random() * 900000),
    dataHora: new Date().toISOString(),
    dataHoraFormatada: new Date().toLocaleString("pt-BR"),
    cliente: {
      nome: nome,
      telefone: telefone
    },
    itens: [...carrinho],
    total: totalGeral,
    totalFormatado: formatarMoeda(totalGeral),
    status: "Recebido na Cozinha"
  };

  // Exibe o pedido no console para fins de desenvolvimento/inspeção
  console.log("=== NOVO PEDIDO REGISTRADO COM SUCESSO ===", pedidoFinalizado);

  // Exibe a confirmação visual elegante para o usuário (Modal)
  abrirModalConfirmacao(pedidoFinalizado);

  return true;
}

// --------------------------------------------------------------------------
// 13. FUNÇÃO: ABRIR MODAL DE CONFIRMAÇÃO E ENVIAR PARA WHATSAPP
// --------------------------------------------------------------------------
function abrirModalConfirmacao(pedido) {
  const modal = document.getElementById("modal-confirmacao");
  const modalNum = document.getElementById("modal-pedido-numero");
  const modalCliente = document.getElementById("modal-cliente-nome");
  const modalTel = document.getElementById("modal-cliente-tel");
  const modalTotal = document.getElementById("modal-pedido-total");
  const btnWhats = document.getElementById("btn-enviar-whatsapp");

  if (!modal) return;

  if (modalNum) modalNum.textContent = `#${pedido.numeroPedido}`;
  if (modalCliente) modalCliente.textContent = pedido.cliente.nome;
  if (modalTel) modalTel.textContent = pedido.cliente.telefone;
  if (modalTotal) modalTotal.textContent = pedido.totalFormatado;

  // Montagem da mensagem amigável para o WhatsApp da lanchonete
  let mensagemWhats = `🍔 *NOVO PEDIDO - BURGUER MANIA* (Pedido #${pedido.numeroPedido})\n\n`;
  mensagemWhats += `👤 *Cliente:* ${pedido.cliente.nome}\n`;
  mensagemWhats += `📱 *Telefone:* ${pedido.cliente.telefone}\n`;
  mensagemWhats += `🕒 *Data:* ${pedido.dataHoraFormatada}\n\n`;
  mensagemWhats += `📋 *ITENS DO PEDIDO:*\n`;

  pedido.itens.forEach(item => {
    mensagemWhats += `• ${item.quantidade}x ${item.nome} - ${formatarMoeda(item.subtotal)}\n`;
    if (item.observacoes) {
      mensagemWhats += `  _Obs: ${item.observacoes}_\n`;
    }
  });

  mensagemWhats += `\n💰 *TOTAL:* ${pedido.totalFormatado}\n\n`;
  mensagemWhats += `Aguardo a confirmação do tempo estimado! Obrigado! 😊`;

  const numeroWhatsAppLanchonete = "5511999998888"; // Número configurável da lanchonete
  const linkWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsAppLanchonete}&text=${encodeURIComponent(mensagemWhats)}`;

  if (btnWhats) {
    btnWhats.onclick = () => {
      window.open(linkWhatsApp, "_blank");
    };
  }

  modal.classList.add("ativo");
}

function fecharModalConfirmacao() {
  const modal = document.getElementById("modal-confirmacao");
  if (modal) {
    modal.classList.remove("ativo");
  }

  // Limpa o carrinho e reseta o formulário após a conclusão do pedido
  carrinho = [];
  atualizarResumoCarrinho();

  const form = document.getElementById("form-pedido");
  if (form) form.reset();
  popularSelectProdutos();
}

// --------------------------------------------------------------------------
// 14. FUNÇÃO: FILTROS DE CATEGORIA DO CARDÁPIO
// --------------------------------------------------------------------------
function configurarFiltrosCategorias() {
  const botoesFiltro = document.querySelectorAll(".btn-filtro");

  botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach(b => b.classList.remove("ativo"));
      botao.classList.add("ativo");

      const categoria = botao.getAttribute("data-categoria") || "todos";
      categoriaAtiva = categoria;
      renderizarCardapio(categoria);
    });
  });
}

// --------------------------------------------------------------------------
// 15. FUNÇÃO: MÁSCARA AUTOMÁTICA DE TELEFONE (XX) XXXXX-XXXX
// --------------------------------------------------------------------------
function configurarMascaraTelefone() {
  const input = document.getElementById("input-telefone");
  if (!input) return;

  input.addEventListener("input", (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length > 6) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
    } else if (valor.length > 2) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    } else if (valor.length > 0) {
      valor = `(${valor}`;
    }

    e.target.value = valor;
  });
}

// --------------------------------------------------------------------------
// 16. FUNÇÃO: MENU MOBILE RESPONSIVO
// --------------------------------------------------------------------------
function configurarMenuMobile() {
  const btnToggle = document.getElementById("btn-menu-mobile");
  const menuNavegacao = document.getElementById("menu-navegacao");
  const linksMenu = document.querySelectorAll(".menu-link");

  if (!btnToggle || !menuNavegacao) return;

  btnToggle.addEventListener("click", () => {
    menuNavegacao.classList.toggle("menu-aberto");
    const estaAberto = menuNavegacao.classList.contains("menu-aberto");
    btnToggle.setAttribute("aria-expanded", estaAberto);
  });

  // Fecha o menu ao clicar em qualquer link
  linksMenu.forEach(link => {
    link.addEventListener("click", () => {
      menuNavegacao.classList.remove("menu-aberto");
    });
  });
}

// --------------------------------------------------------------------------
// 17. CONFIGURAÇÃO DO SUBMIT DO FORMULÁRIO
// --------------------------------------------------------------------------
function configurarFormularioPedido() {
  const form = document.getElementById("form-pedido");
  const btnAdd = document.getElementById("btn-adicionar-pedido");

  if (btnAdd) {
    btnAdd.addEventListener("click", adicionarAoCarrinho);
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      salvarPedido(e);
    });
  }
}
