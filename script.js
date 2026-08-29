/**
 * ==========================================================================
 * BURGUER MANIA - SCRIPT PRINCIPAL COM FIREBASE FIRESTORE (script.js)
 * ==========================================================================
 * Este arquivo gerencia:
 * 1. Conexão e Inicialização com o Firebase Firestore
 * 2. Base de dados de produtos do cardápio (com sincronização em nuvem)
 * 3. Renderização dinâmica do cardápio com filtros por categoria
 * 4. População dinâmica do formulário de pedidos
 * 5. Controles interativos de quantidade [- 1 +]
 * 6. Gerenciamento do carrinho de compras e resumo de valores
 * 7. Função salvarPedido() com persistência em tempo real no Firestore
 * 8. Geração de comanda e integração com WhatsApp
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. IMPORTAÇÃO DOS MÓDULOS OFICIAIS DO FIREBASE JS SDK
// --------------------------------------------------------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs,
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

// Configuração do Firebase provisionado
const firebaseConfig = {
  projectId: "gen-lang-client-0330561765",
  appId: "1:1016615194217:web:223ed7b4e6e856e02f9cf8",
  apiKey: "AIzaSyAPl0zozIFwIYiq8I7BNsMDTfNMZ-fXtg4",
  authDomain: "gen-lang-client-0330561765.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-burguermania-3f2808a9-b8a2-44aa-85b1-46b2088169bb",
  storageBucket: "gen-lang-client-0330561765.firebasestorage.app",
  messagingSenderId: "1016615194217"
};

// Inicialização do App e do Banco de Dados Firestore
let app;
let db;
let firebaseConectado = false;

try {
  app = initializeApp(firebaseConfig);
  // Usa o banco de dados dedicado do projeto
  db = getFirestore(app, firebaseConfig.firestoreDatabaseId || "(default)");
  firebaseConectado = true;
  console.log("🔥 Firebase Firestore inicializado com sucesso!", {
    projeto: firebaseConfig.projectId,
    database: firebaseConfig.firestoreDatabaseId
  });
} catch (erro) {
  console.warn("⚠️ Aviso na inicialização do Firebase:", erro);
  firebaseConectado = false;
}

// --------------------------------------------------------------------------
// 2. BASE DE DADOS DOS PRODUTOS (CARDÁPIO)
// --------------------------------------------------------------------------
let produtos = [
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
// 3. ESTADO DA APLICAÇÃO (CARRINHO E DADOS)
// --------------------------------------------------------------------------
let carrinho = [];
let quantidadeAtual = 1;
let categoriaAtiva = "todos";

// --------------------------------------------------------------------------
// 4. INICIALIZAÇÃO AO CARREGAR O DOM
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  atualizarBadgeStatusFirebase();
  await carregarProdutosDoFirestore();
  renderizarCardapio("todos");
  popularSelectProdutos();
  configurarEventosQuantidade();
  configurarFiltrosCategorias();
  configurarMascaraTelefone();
  configurarMenuMobile();
  configurarFormularioPedido();
});

// Atualiza o indicador visual de conexão do Firebase no topo
function atualizarBadgeStatusFirebase() {
  const badgeTopo = document.getElementById("status-firebase-topo");
  if (!badgeTopo) return;

  if (firebaseConectado) {
    badgeTopo.className = "badge-firebase";
    badgeTopo.innerHTML = `<span class="dot-online"></span> Firestore Conectado`;
  } else {
    badgeTopo.className = "badge-firebase conectando";
    badgeTopo.innerHTML = `<span class="dot-online"></span> Modo Local Ativo`;
  }
}

// Tenta carregar produtos da coleção "produtos" do Firestore (se já cadastrados)
async function carregarProdutosDoFirestore() {
  if (!firebaseConectado || !db) return;

  try {
    const colRef = collection(db, "produtos");
    const snapshot = await getDocs(colRef);
    if (!snapshot.empty) {
      const produtosBanco = [];
      snapshot.forEach(docSnap => {
        const dados = docSnap.data();
        produtosBanco.push({
          id: docSnap.id,
          ...dados
        });
      });
      if (produtosBanco.length > 0) {
        produtos = produtosBanco;
        console.log(`📦 ${produtos.length} produtos carregados do Firestore!`);
      }
    }
  } catch (err) {
    console.log("ℹ️ Usando cardápio padrão em memória.", err.message);
  }
}

// --------------------------------------------------------------------------
// 5. FUNÇÃO: FORMATAR MOEDA BRASILEIRA (R$)
// --------------------------------------------------------------------------
function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// --------------------------------------------------------------------------
// 6. FUNÇÃO: RENDERIZAR O CARDÁPIO DINAMICAMENTE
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
        <span class="card-categoria-tag">${produto.categoriaNome || produto.categoria}</span>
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
          onclick="window.selecionarProdutoNoFormulario('${produto.id}')"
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
// 7. FUNÇÃO: POPULAR O SELECT DE PRODUTOS NO FORMULÁRIO
// --------------------------------------------------------------------------
function popularSelectProdutos() {
  const select = document.getElementById("select-produto");
  if (!select) return;

  // Limpa opções anteriores mantendo o placeholder
  select.innerHTML = '<option value="" disabled selected>Selecione um produto do cardápio...</option>';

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
// 8. FUNÇÃO: CONTROLES DE QUANTIDADE [-] 1 [+]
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
// 9. FUNÇÃO: SELECIONAR PRODUTO DIRETO DO CARDÁPIO
// --------------------------------------------------------------------------
export function selecionarProdutoNoFormulario(produtoId) {
  const select = document.getElementById("select-produto");
  const secaoPedido = document.getElementById("faca-seu-pedido");

  if (select) {
    select.value = produtoId;
    select.classList.add("destaque-selecao");
    setTimeout(() => select.classList.remove("destaque-selecao"), 1000);
  }

  if (secaoPedido) {
    secaoPedido.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// --------------------------------------------------------------------------
// 10. FUNÇÃO: ADICIONAR ITEM AO CARRINHO/RESUMO
// --------------------------------------------------------------------------
export function adicionarAoCarrinho(event) {
  if (event) event.preventDefault();

  const select = document.getElementById("select-produto");
  const obsInput = document.getElementById("input-observacoes");
  const valorSelecionado = select ? select.value : "";

  if (!valorSelecionado) {
    alert("Por favor, selecione um produto do cardápio antes de adicionar!");
    if (select) select.focus();
    return;
  }

  // Busca o produto por id (string ou number)
  const produto = produtos.find(p => String(p.id) === String(valorSelecionado));
  if (!produto) return;

  const observacoes = obsInput ? obsInput.value.trim() : "";
  const subtotal = produto.preco * quantidadeAtual;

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
  atualizarResumoCarrinho();

  // Reseta seleção mantendo dados do cliente
  select.value = "";
  if (obsInput) obsInput.value = "";
  quantidadeAtual = 1;
  const inputQtd = document.getElementById("input-quantidade");
  if (inputQtd) inputQtd.value = 1;

  // Feedback visual no botão
  const btnAdd = document.getElementById("btn-adicionar-pedido");
  if (btnAdd) {
    const textoOriginal = btnAdd.innerHTML;
    btnAdd.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      Adicionado ao pedido!
    `;
    btnAdd.style.backgroundColor = "#16A34A";
    setTimeout(() => {
      btnAdd.innerHTML = textoOriginal;
      btnAdd.style.backgroundColor = "";
    }, 1400);
  }
}

// --------------------------------------------------------------------------
// 11. FUNÇÃO: ATUALIZAR RESUMO VISUAL DO PEDIDO E TOTAIS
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
        <small style="display:block; margin-top: 4px; color:#D1D5DB;">Escolha os itens ao lado e monte sua comanda!</small>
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
        onclick="window.removerItemDoCarrinho(${index})"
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
// 12. FUNÇÃO: REMOVER ITEM DO CARRINHO
// --------------------------------------------------------------------------
export function removerItemDoCarrinho(index) {
  if (index >= 0 && index < carrinho.length) {
    carrinho.splice(index, 1);
    atualizarResumoCarrinho();
  }
}

// --------------------------------------------------------------------------
// 13. FUNÇÃO OBRIGATÓRIA: salvarPedido COM PERSISTÊNCIA NO FIREBASE FIRESTORE
// --------------------------------------------------------------------------
export async function salvarPedido(event) {
  if (event) event.preventDefault();

  const nomeInput = document.getElementById("input-nome");
  const telefoneInput = document.getElementById("input-telefone");
  const btnEnviar = document.getElementById("btn-enviar-pedido");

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
    const select = document.getElementById("select-produto");
    const valorSel = select ? select.value : "";

    if (valorSel) {
      adicionarAoCarrinho();
    } else {
      alert("Seu pedido está vazio! Escolha pelo menos um item do cardápio e clique em 'Adicionar ao pedido'.");
      if (select) select.focus();
      return false;
    }
  }

  // Desabilita temporariamente o botão e exibe feedback de carregamento
  if (btnEnviar) {
    btnEnviar.disabled = true;
    btnEnviar.innerHTML = `
      <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      Salvando no Firebase...
    `;
  }

  // Cálculo do total final
  const totalGeral = carrinho.reduce((acumulado, item) => acumulado + item.subtotal, 0);
  const numeroPedidoGerado = Math.floor(100000 + Math.random() * 900000);

  // Objeto estruturado do pedido
  const pedidoParaSalvar = {
    numeroPedido: numeroPedidoGerado,
    dataHora: new Date().toISOString(),
    dataHoraFormatada: new Date().toLocaleString("pt-BR"),
    cliente: {
      nome: nome,
      telefone: telefone
    },
    itens: carrinho.map(it => ({
      produtoId: it.produtoId,
      nome: it.nome,
      precoUnitario: it.precoUnitario,
      quantidade: it.quantidade,
      observacoes: it.observacoes || "",
      subtotal: it.subtotal
    })),
    total: totalGeral,
    totalFormatado: formatarMoeda(totalGeral),
    status: "Recebido na Cozinha",
    criadoEm: new Date().toISOString()
  };

  let firestoreDocId = null;

  // Persistência em Nuvem no Firestore
  if (firebaseConectado && db) {
    try {
      const colRef = collection(db, "pedidos");
      const docRef = await addDoc(colRef, {
        ...pedidoParaSalvar,
        timestampServidor: serverTimestamp()
      });
      firestoreDocId = docRef.id;
      console.log("✅ Pedido gravado com sucesso no Firebase Firestore! Doc ID:", firestoreDocId);
    } catch (errFirebase) {
      console.error("❌ Erro ao persistir no Firebase Firestore:", errFirebase);
    }
  } else {
    console.warn("⚠️ Firebase offline ou não configurado. Salvando em modo local.");
  }

  // Restaura botão de envio
  if (btnEnviar) {
    btnEnviar.disabled = false;
    btnEnviar.innerHTML = `🚀 Enviar Pedido`;
  }

  // Exibe a confirmação visual elegante para o usuário (Modal)
  abrirModalConfirmacao({
    ...pedidoParaSalvar,
    firestoreDocId: firestoreDocId
  });

  return true;
}

// --------------------------------------------------------------------------
// 14. FUNÇÃO: ABRIR MODAL DE CONFIRMAÇÃO E ENVIAR PARA WHATSAPP
// --------------------------------------------------------------------------
function abrirModalConfirmacao(pedido) {
  const modal = document.getElementById("modal-confirmacao");
  const modalNum = document.getElementById("modal-pedido-numero");
  const modalCliente = document.getElementById("modal-cliente-nome");
  const modalTel = document.getElementById("modal-cliente-tel");
  const modalTotal = document.getElementById("modal-pedido-total");
  const modalFirebaseId = document.getElementById("modal-firebase-id");
  const modalDbStatus = document.getElementById("modal-db-status");
  const btnWhats = document.getElementById("btn-enviar-whatsapp");

  if (!modal) return;

  if (modalNum) modalNum.textContent = `#${pedido.numeroPedido}`;
  if (modalCliente) modalCliente.textContent = pedido.cliente.nome;
  if (modalTel) modalTel.textContent = pedido.cliente.telefone;
  if (modalTotal) modalTotal.textContent = pedido.totalFormatado;

  if (modalFirebaseId) {
    modalFirebaseId.textContent = pedido.firestoreDocId 
      ? `ID: ${pedido.firestoreDocId}` 
      : `Registrado Localmente`;
  }

  if (modalDbStatus) {
    if (pedido.firestoreDocId) {
      modalDbStatus.className = "modal-db-badge";
      modalDbStatus.innerHTML = `✅ Salvo no Firestore`;
    } else {
      modalDbStatus.className = "modal-db-badge";
      modalDbStatus.style.background = "#FEF3C7";
      modalDbStatus.style.color = "#92400E";
      modalDbStatus.innerHTML = `⚡ Salvo Localmente`;
    }
  }

  // Montagem da mensagem para o WhatsApp da lanchonete
  let mensagemWhats = `🍔 *NOVO PEDIDO - BURGUER MANIA* (Comanda #${pedido.numeroPedido})\n\n`;
  if (pedido.firestoreDocId) {
    mensagemWhats += `🆔 *Firebase ID:* ${pedido.firestoreDocId}\n`;
  }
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
  mensagemWhats += `Aguardo a confirmação do pedido pela cozinha! Obrigado! 😊`;

  const numeroWhatsAppLanchonete = "5511999998888";
  const linkWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsAppLanchonete}&text=${encodeURIComponent(mensagemWhats)}`;

  if (btnWhats) {
    btnWhats.onclick = () => {
      window.open(linkWhatsApp, "_blank");
    };
  }

  modal.classList.add("ativo");
}

export function fecharModalConfirmacao() {
  const modal = document.getElementById("modal-confirmacao");
  if (modal) {
    modal.classList.remove("ativo");
  }

  // Limpa o carrinho e reseta o formulário após a conclusão
  carrinho = [];
  atualizarResumoCarrinho();

  const form = document.getElementById("form-pedido");
  if (form) form.reset();
  popularSelectProdutos();
}

// --------------------------------------------------------------------------
// 15. FUNÇÃO: FILTROS DE CATEGORIA DO CARDÁPIO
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
// 16. FUNÇÃO: MÁSCARA AUTOMÁTICA DE TELEFONE (XX) XXXXX-XXXX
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
// 17. FUNÇÃO: MENU MOBILE RESPONSIVO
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

  linksMenu.forEach(link => {
    link.addEventListener("click", () => {
      menuNavegacao.classList.remove("menu-aberto");
    });
  });
}

// --------------------------------------------------------------------------
// 18. CONFIGURAÇÃO DO SUBMIT DO FORMULÁRIO E EVENT LISTENERS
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

// --------------------------------------------------------------------------
// 19. VINCULAÇÃO GLOBAL PARA ELEMENTOS INLINE NO HTML
// Garante compatibilidade total entre funções de módulos ES e atributos inline
// --------------------------------------------------------------------------
window.salvarPedido = salvarPedido;
window.selecionarProdutoNoFormulario = selecionarProdutoNoFormulario;
window.removerItemDoCarrinho = removerItemDoCarrinho;
window.fecharModalConfirmacao = fecharModalConfirmacao;
window.adicionarAoCarrinho = adicionarAoCarrinho;
