/* Saldão Total — script.js */

const WHATSAPP_NUMERO = "5545999999999";

/* Monta um link do WhatsApp com a mensagem preenchida */
function linkWhatsApp(mensagem) {
  const texto = encodeURIComponent(mensagem);
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`;
}

/* Menu mobile */
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const aberto = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(aberto));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("is-open"));
  });
}

/* Botão flutuante do WhatsApp, injetado em todas as páginas */
function initFloatingWhatsApp() {
  if (document.querySelector(".whats-float")) return;

  const mensagemPadrao =
    "Olá! Vi o site de vocês e queria saber quais produtos estão disponíveis.";

  const botao = document.createElement("a");
  botao.href = linkWhatsApp(mensagemPadrao);
  botao.target = "_blank";
  botao.rel = "noopener";
  botao.className = "whats-float";
  botao.setAttribute("aria-label", "Falar no WhatsApp");
  botao.innerHTML = `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.6.8 5 2.1 7L3 29l6.7-2.3c1.9 1 4.1 1.6 6.3 1.6 7 0 12.7-5.6 12.7-12.5S23 3 16 3zm0 22.8c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.3 1.3-3.8-.3-.4a10.1 10.1 0 0 1-1.7-5.7C5.3 9.9 10.1 5.2 16 5.2S26.7 9.9 26.7 15.5 21.9 25.8 16 25.8zm5.8-7.6c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.5a.6.6 0 0 0 0-.5c-.1-.2-.7-1.7-1-2.3s-.6-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7c0 1.6 1.2 3.1 1.3 3.3.2.2 2.3 3.6 5.7 5a19.5 19.5 0 0 0 1.9.7 4.6 4.6 0 0 0 2.1.1c.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/>
    </svg>`;

  document.body.appendChild(botao);
}

/* Usa apenas fotos cadastradas; não coloca emojis no lugar das imagens. */
function renderFotoProduto(produto) {
  if (produto.foto) {
    return `<img src="${produto.foto}" alt="${produto.nome}" loading="lazy">`;
  }
  return '<span class="foto-indisponivel">Foto indisponível</span>';
}

/* Monta os cards da vitrine (produtos.html) a partir do array PRODUTOS */
function renderGridProdutos() {
  const grid = document.querySelector("#grid-produtos");
  if (!grid || typeof PRODUTOS === "undefined") return;

  grid.innerHTML = PRODUTOS.map(
    (produto) => `
    <article class="product-card" data-categoria="${produto.categoria}">
      <a class="product-media" href="produto.html?id=${produto.id}" target="_blank" rel="noopener">
        <span class="badge">${produto.badgeAvaria}</span>
        ${renderFotoProduto(produto)}
      </a>
      <div class="product-body">
        <span class="cat">${produto.categoriaLabel}</span>
        <a href="produto.html?id=${produto.id}" target="_blank" rel="noopener"><h3>${produto.nome}</h3></a>
        <p class="avaria">Avaria: ${produto.badgeAvaria}</p>
        <div class="price-row">
          <span class="old">${produto.precoAntigo}</span>
          <span class="now">${produto.precoAtual}</span>
        </div>
        <a class="btn btn--whats" href="produto.html?id=${produto.id}" target="_blank" rel="noopener">
          Ver detalhes do produto
        </a>
      </div>
    </article>`
  ).join("");
}

/* Combina categoria ativa + termo de busca para mostrar/esconder cards */
function aplicarFiltrosProdutos() {
  const cards = document.querySelectorAll(".product-card");
  if (!cards.length) return;

  const categoriaAtiva =
    document.querySelector(".filter-btn.is-active")?.dataset.categoria || "todos";
  const termo = (document.querySelector("#busca-produto")?.value || "")
    .trim()
    .toLowerCase();

  cards.forEach((card) => {
    const nome = card.querySelector("h3")?.textContent.toLowerCase() || "";
    const combinaCategoria = categoriaAtiva === "todos" || card.dataset.categoria === categoriaAtiva;
    const combinaBusca = !termo || nome.includes(termo);
    card.style.display = combinaCategoria && combinaBusca ? "" : "none";
  });
}

/* Botões de categoria da vitrine */
function initFiltrosProdutos() {
  const botoes = document.querySelectorAll(".filter-btn");
  if (!botoes.length) return;

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoes.forEach((b) => b.classList.remove("is-active"));
      botao.classList.add("is-active");
      aplicarFiltrosProdutos();
    });
  });
}

/* Preenche o href dos botões [data-produto] com o link do WhatsApp */
function initInteresseProdutos() {
  document.querySelectorAll("[data-produto]").forEach((botao) => {
    const nomeProduto = botao.dataset.produto;
    let mensagem = `Olá! Vi o anúncio de ${nomeProduto} no site. Ainda está disponível?`;
    if (nomeProduto === "produtos em geral") {
      mensagem = "Olá! Gostaria de saber quais produtos estão disponíveis na loja.";
    } else if (nomeProduto === "novidades da loja") {
      mensagem = "Olá! Gostaria de saber se chegaram produtos novos na loja.";
    }
    botao.href = linkWhatsApp(mensagem);
    botao.target = "_blank";
    botao.rel = "noopener";
  });
}

/* Busca do cabeçalho: sempre leva até a vitrine filtrada */
function initBusca() {
  const form = document.querySelector("#search-form");
  if (!form) return;

  const input = form.querySelector("#busca-produto");
  const preview = document.querySelector("#search-preview");
  const grid = document.querySelector("#grid-produtos");

  const termoUrl = new URLSearchParams(window.location.search).get("busca");
  if (termoUrl) input.value = termoUrl;

  if (grid) {
    input.addEventListener("input", aplicarFiltrosProdutos);
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (preview) preview.classList.remove("is-open");

    const termo = input.value.trim();
    if (grid) {
      aplicarFiltrosProdutos();
    } else {
      window.location.href = `produtos.html${termo ? "?busca=" + encodeURIComponent(termo) : ""}`;
    }
  });
}

/* Preview de produtos que aparece embaixo da barra de busca */
function initBuscaPreview() {
  const wrap = document.querySelector(".search-wrap");
  const input = document.querySelector("#busca-produto");
  const preview = document.querySelector("#search-preview");
  if (!wrap || !input || !preview || typeof PRODUTOS === "undefined") return;

  function renderPreview(valor) {
    const termo = valor.trim().toLowerCase();

    if (!termo) {
      preview.innerHTML = "";
      preview.classList.remove("is-open");
      return;
    }

    const resultados = PRODUTOS.filter((p) => p.nome.toLowerCase().includes(termo)).slice(0, 5);

    preview.innerHTML = resultados.length
      ? resultados
          .map(
            (p) => `
        <a class="search-preview-item" href="produto.html?id=${p.id}" target="_blank" rel="noopener">
          <span class="info">
            <span class="nome">${p.nome}</span>
            <span class="preco">${p.precoAtual}</span>
          </span>
        </a>`
          )
          .join("") +
        `<a class="search-preview-all" href="produtos.html?busca=${encodeURIComponent(valor.trim())}">Ver todos os resultados</a>`
      : `<div class="search-preview-empty">Nenhum produto encontrado.</div>`;

    preview.classList.add("is-open");
  }

  input.addEventListener("input", () => renderPreview(input.value));
  input.addEventListener("focus", () => {
    if (input.value.trim()) renderPreview(input.value);
  });
  input.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") preview.classList.remove("is-open");
  });
  document.addEventListener("click", (evento) => {
    if (!wrap.contains(evento.target)) preview.classList.remove("is-open");
  });
}

/* Página de detalhe do produto (produto.html?id=...) */
function initPaginaProduto() {
  const container = document.querySelector("#produto-detalhe");
  if (!container || typeof PRODUTOS === "undefined") return;

  const id = new URLSearchParams(window.location.search).get("id");
  const produto = PRODUTOS.find((p) => p.id === id);

  if (!produto) {
    container.innerHTML = `
      <div class="section-head">
        <span class="kicker">Produto</span>
        <h2>Produto não encontrado</h2>
        <p>O link pode estar errado ou o produto pode não estar mais disponível.</p>
      </div>
      <a href="produtos.html" class="btn btn--primary">Voltar para a vitrine</a>`;
    return;
  }

  document.title = `${produto.nome} | Saldão Total`;

  const mensagem = `Olá! Vi o anúncio de ${produto.nome} no site. Ainda está disponível?`;

  const fotosAvaria = produto.avariaFotos?.length
    ? `<p class="avaria-gallery-label">Fotos da avaria</p>
       <div class="avaria-gallery">
         ${produto.avariaFotos.map((src) => `<div class="avaria-thumb avaria-thumb--foto"><img src="${src}" alt="Foto da avaria de ${produto.nome}" loading="lazy"></div>`).join("")}
       </div>`
    : "";

  container.innerHTML = `
    <div class="produto-layout">
      <div>
        <div class="hero-photo">
          <span class="badge-hoje">
            <span class="eyebrow">${produto.categoriaLabel}</span>
            <span class="valor">${produto.badgeAvaria}</span>
          </span>
          <div class="foto-produto">${renderFotoProduto(produto)}</div>
        </div>

        ${fotosAvaria}
      </div>

      <div>
        <span class="kicker">${produto.categoriaLabel}</span>
        <h1>${produto.nome}</h1>

        <div class="price-row produto-preco">
          <span class="old">${produto.precoAntigo}</span>
          <span class="now">${produto.precoAtual}</span>
        </div>

        <div class="produto-estado">
          <h3>Estado da avaria</h3>
          <p>${produto.avaria}</p>
        </div>

        <div class="produto-ctas">
          <a class="btn btn--whats" href="${linkWhatsApp(mensagem)}" target="_blank" rel="noopener">Perguntar pelo WhatsApp</a>
          <a class="btn btn--ghost" href="tel:+${WHATSAPP_NUMERO}">Ligar para a loja</a>
        </div>

        <a href="produtos.html" class="btn btn--ghost produto-voltar">← Voltar para todos os produtos</a>
      </div>
    </div>`;
}

/* Faixa rolante infinita do topo */
const marqueeItems = [
  { text: "Produtos com pequenas avarias", accent: false },
  { text: "Consulte os preços", accent: true },
  { text: "Combine uma visita", accent: false },
  { text: "Confira na loja", accent: true },
  { text: "Fale pelo WhatsApp", accent: false },
  { text: "Saldão Total", accent: true },
  { text: "Móveis e eletrodomésticos", accent: false },
  { text: "Veja o catálogo", accent: true },
];

function initMarquee() {
  const track = document.querySelector("#marquee-track");
  if (!track) return;

  const montarItens = () =>
    marqueeItems
      .map((item) => `<span class="marquee-item${item.accent ? " accent" : ""}">${item.text}</span>`)
      .join("");

  track.innerHTML = montarItens() + montarItens();
}

/* Sorteia o produto em destaque da home e liga a foto até a página dele */
function initHeroProdutoAleatorio() {
  const link = document.querySelector("#hero-photo-link");
  const foto = document.querySelector("#hero-foto-produto");
  const nome = document.querySelector("#hero-nome-produto");
  const preco = document.querySelector("#hero-preco-produto");
  const badge = document.querySelector("#hero-badge-preco");
  if (!link || !foto || !nome || !preco || !badge || typeof PRODUTOS === "undefined") return;

  const produto = PRODUTOS[Math.floor(Math.random() * PRODUTOS.length)];
  link.href = `produto.html?id=${produto.id}`;
  foto.innerHTML = renderFotoProduto(produto);
  nome.textContent = produto.nome;
  preco.textContent = produto.precoAtual;
  badge.textContent = `${produto.nome.split(" ")[0]} a ${produto.precoAtual}`;
}

/* Toast simples de confirmação */
function mostrarToast(texto) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = texto;
  toast.classList.add("is-visible");
  clearTimeout(mostrarToast._t);
  mostrarToast._t = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

/* Formulário de agendamento (contato.html), monta a mensagem e abre o WhatsApp */
function initFormAgendamento() {
  const form = document.querySelector("#form-agendamento");
  if (!form) return;

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = form.nome.value.trim();
    const telefone = form.telefone.value.trim();
    const data = form.data.value;
    const horario = form.horario.value;
    const mensagemExtra = form.mensagem.value.trim();

    if (!nome || !telefone) {
      mostrarToast("Preencha nome e telefone para continuar.");
      return;
    }

    const dataFormatada = data
      ? new Date(data + "T00:00:00").toLocaleDateString("pt-BR")
      : "a combinar";

    let mensagem = `Olá! Meu nome é ${nome} e quero agendar uma visita à loja.\n`;
    mensagem += `Data desejada: ${dataFormatada}\n`;
    mensagem += `Horário: ${horario || "a combinar"}\n`;
    mensagem += `Telefone para contato: ${telefone}`;
    if (mensagemExtra) mensagem += `\nMensagem: ${mensagemExtra}`;

    window.open(linkWhatsApp(mensagem), "_blank", "noopener");
    mostrarToast("Abrindo o WhatsApp com os dados informados...");
    form.reset();
  });
}

/* Inicialização */
document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initFloatingWhatsApp();
  initMarquee();
  renderGridProdutos();
  initBusca();
  initBuscaPreview();
  initFiltrosProdutos();
  initInteresseProdutos();
  initFormAgendamento();
  initHeroProdutoAleatorio();
  initPaginaProduto();

  if (document.querySelector("#grid-produtos")) aplicarFiltrosProdutos();
});
