/* =========================================================
   Saldão Total — dados dos produtos
   Fonte única usada pela vitrine (produtos.html), pela página
   de detalhe (produto.html) e pela busca com preview.

   Para usar fotos reais de produtos, coloque o arquivo em img/
   e adicione foto: "img/sofa.jpg" no produto.
   Para adicionar imagens complementares, preencha avariaFotos:
   avariaFotos: ["img/sofa-detalhe-1.jpg", "img/sofa-detalhe-2.jpg"]
   Sem foto cadastrada, aparece apenas "Foto indisponível".
   Sem fotos da avaria, a galeria não é exibida.
   ========================================================= */

const PRODUTOS = [
  {
    id: "sofa-retratil",
    nome: "Sofá 3 lugares retrátil",
    categoria: "moveis",
    categoriaLabel: "Móveis",
    badgeAvaria: "Risco na lateral",
    avaria:
      "Risco pequeno na lateral do braço direito. A estrutura e o mecanismo de reclinação foram testados e funcionam normalmente.",
    avariaFotos: [],
    precoAntigo: "R$ 1.899",
    precoAtual: "R$ 1.190",
  },
  {
    id: "geladeira-400l",
    nome: "Geladeira Frost Free 400L",
    categoria: "eletro",
    categoriaLabel: "Eletrodomésticos",
    badgeAvaria: "Caixa aberta",
    avaria:
      "A caixa foi aberta para conferência. A geladeira ainda não foi ligada e não tem danos aparentes.",
    avariaFotos: [],
    precoAntigo: "R$ 3.200",
    precoAtual: "R$ 2.190",
  },
  {
    id: "fogao-5-bocas",
    nome: "Fogão 5 bocas inox",
    categoria: "eletro",
    categoriaLabel: "Eletrodomésticos",
    badgeAvaria: "Amassado leve",
    avaria:
      "Amassado pequeno na lateral esquerda. O forno e os queimadores funcionam normalmente.",
    avariaFotos: [],
    precoAntigo: "R$ 1.450",
    precoAtual: "R$ 990",
  },
  {
    id: "cama-box-casal",
    nome: "Cama box casal",
    categoria: "moveis",
    categoriaLabel: "Móveis",
    badgeAvaria: "Tecido puxado",
    avaria:
      "Há um pequeno puxado no tecido da cabeceira. O box e o colchão não apresentam danos.",
    avariaFotos: [],
    precoAntigo: "R$ 1.100",
    precoAtual: "R$ 720",
  },
  {
    id: "mesa-jantar-6",
    nome: "Mesa de jantar 6 lugares",
    categoria: "moveis",
    categoriaLabel: "Móveis",
    badgeAvaria: "Pintura retocada",
    avaria:
      "Um dos pés da mesa recebeu um retoque de pintura. A marca é pouco visível.",
    avariaFotos: [],
    precoAntigo: "R$ 1.680",
    precoAtual: "R$ 1.050",
  },
  {
    id: "maquina-lavar-12kg",
    nome: "Máquina de lavar 12kg",
    categoria: "eletro",
    categoriaLabel: "Eletrodomésticos",
    badgeAvaria: "Embalagem violada",
    avaria:
      "A embalagem original foi violada durante o transporte. A máquina não foi usada.",
    avariaFotos: [],
    precoAntigo: "R$ 2.100",
    precoAtual: "R$ 1.590",
  },
];
