/* =========================================================
   Dados e Interatividade — Portal Descubra SC
   ========================================================= */

const DESTINOS_INFO = {
  "praia-do-rosa": {
    nome: "Praia do Rosa",
    cidade: "Imbituba",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Praia_do_Rosa.jpg?width=1200",
    historia:
      "Descoberta na década de 1970 por surfistas em busca de ondas preservadas, a Praia do Rosa faz parte do Clube das Baías Mais Belas do Mundo e integra a Área de Proteção Ambiental da Baleia Franca.",
    epoca: "Setembro a novembro para avistamento de baleias-francas; dezembro a março para banho de mar e clima quente.",
    valor: "Entrada gratuita na praia. Trilhas ecológicas e estacionamentos próximos variam entre R$ 20 e R$ 40.",
    atracoes: [
      "Trilha da Praia Vermelha e Praia do Luz",
      "Observação de baleias-francas na costa",
      "Lagoa do Meio para stand-up paddle e caiaque",
      "Centrinho gastronômico com pousadas e cafés"
    ]
  },
  "beto-carrero": {
    nome: "Beto Carrero World",
    cidade: "Penha",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Castelo_das_Na%C3%A7%C3%B5es_no_Beto_Carrero_World,_Penha_SC.JPG?width=1200",
    historia:
      "Inaugurado em 1991 pelo artista e empresário João Batista Sérgio Murad (Beto Carrero), tornou-se o maior parque temático da América Latina, com mais de 100 atrações divididas em áreas temáticas.",
    epoca: "Ano inteiro; meses como março, maio, agosto e novembro têm filas menores que férias escolares.",
    valor: "Passaporte diário entre R$ 130 e R$ 280 (varia conforme temporada e compra antecipada).",
    atracoes: [
      "Montanhas-russas FireWhip e Star Mountain",
      "Big Tower (torre de queda livre com 100 m)",
      "Espetáculo Hot Wheels Epic Show e Acqua",
      "Área temática Nerf Mania e Madagascar"
    ]
  },
  "serra-rio-rastro": {
    nome: "Serra do Rio do Rastro",
    cidade: "Bom Jardim da Serra / Lauro Müller",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Subindo_a_Serra_do_Rio_do_Rastro.jpg?width=1200",
    historia:
      "Antigo caminho utilizado por tropeiros desde o século XIX para ligar o planalto serrano ao litoral sul, a rodovia SC-390 é hoje um marco da engenharia e um dos cartões-postais mais fotografados do Brasil.",
    epoca: "Maio a agosto para vivenciar o frio intenso e geadas; primavera e outono oferecem dias mais claros no mirante.",
    valor: "Acesso gratuito pela rodovia SC-390 e Mirante principal. Passeios guiados em cânions custam em média R$ 80 a R$ 160.",
    atracoes: [
      "Mirante da Serra do Rio do Rastro (1.421 m)",
      "Cânion da Ronda e Cânion das Laranjeiras",
      "Observação de quatis e araucárias nativas",
      "Vinícolas de altitude em Bom Jardim da Serra"
    ]
  },
  "balneario-camboriu": {
    nome: "Balneário Camboriú",
    cidade: "Balneário Camboriú",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Vista_panor%C3%A2mica_de_Balne%C3%A1rio_Cambori%C3%BA_SC_a_partir_do_Parque_Unipraias.JPG?width=1200",
    historia:
      "Emancipada em 1964, Balneário Camboriú cresceu rapidamente como polo turístico do Sul do Brasil, destacando-se pela moderna orla alargada da Praia Central e infraestrutura hoteleira completa.",
    epoca: "Dezembro a março para praias; durante todo o ano para parques, compras e gastronomia.",
    valor: "Praia Central gratuita. Teleférico do Parque Unipraias cerca de R$ 70; Roda-Gigante FG Big Wheel cerca de R$ 65.",
    atracoes: [
      "Bondinho do Parque Unipraias ligando à Praia de Laranjeiras",
      "FG Big Wheel na Barra Norte",
      "Passarela da Barra e Molhe da Barra Sul",
      "Monumento Cristo Luz com vista noturna"
    ]
  },
  florianopolis: {
    nome: "Ilha da Magia",
    cidade: "Florianópolis",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Ponte_Hercilio_Luz_-_Florianopolis_-_Santa_Catarina.jpg?width=1200",
    historia:
      "Colonizada por açorianos no século XVIII, Florianópolis combina vilarejos históricos de pescadores, fortalezas centenárias e mais de 40 praias cercadas por Mata Atlântica.",
    epoca: "Novembro a abril para curtir as praias; maio a outubro é ideal para trilhas e gastronomia de ostras.",
    valor: "Praias e Ponte Hercílio Luz têm acesso gratuito. Passeios de barco à Ilha do Campeche custam cerca de R$ 150 a R$ 220.",
    atracoes: [
      "Ponte Hercílio Luz e Centro Histórico",
      "Dunas da Joaquina e Lagoa da Conceição",
      "Ilha do Campeche (águas caribenhas)",
      "Rota gastronômica de Ribeirão da Ilha e Santo Antônio de Lisboa"
    ]
  },
  blumenau: {
    nome: "Vila Germânica",
    cidade: "Blumenau",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Foto_a%C3%A9rea_Blumenau.jpg?width=1200",
    historia:
      "Fundada em 1850 pelo Dr. Hermann Otto Blumenau e imigrantes alemães, a cidade preservou fortemente a arquitetura enxaimel, a culinária típica e a tradição cervejeira.",
    epoca: "Outubro durante a Oktoberfest; abril a setembro para clima ameno e festivais gastronômicos.",
    valor: "Entrada gratuita no Parque Vila Germânica na maior parte do ano. Ingressos da Oktoberfest variam de R$ 25 a R$ 70.",
    atracoes: [
      "Parque Vila Germânica e Oktoberfest",
      "Museu da Cerveja e Rota das Cervejarias Artesanais",
      "Prefeitura Municipal e Rua XV de Novembro",
      "Teatro Carlos Gomes e Museu da Família Colonial"
    ]
  },
  urubici: {
    nome: "Morro da Igreja",
    cidade: "Urubici",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Urubici_SC_Brasil_-_Portal_da_Cidade_-_panoramio.jpg?width=1200",
    historia:
      "Situada na Serra Catarinense, Urubici abrigou antigas populações indígenas que deixaram inscrições rupestres e hoje é referência nacional em ecoturismo e turismo de inverno.",
    epoca: "Junho a agosto para frio extremo e chance de neve; primavera e verão para cachoeiras e trilhas.",
    valor: "Acesso ao Morro da Igreja é gratuito mediante agendamento prévio no ICMBio. Propriedades privadas com cachoeiras cobram R$ 20 a R$ 60.",
    atracoes: [
      "Morro da Igreja (1.822 m) e Pedra Furada",
      "Serra do Corvo Branco",
      "Cascata Véu de Noiva e Cascata do Avencal",
      "Morro do Campestre e inscrições rupestres"
    ]
  },
  bombinhas: {
    nome: "Praia de Bombinhas",
    cidade: "Bombinhas",
    imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Bombinhas_-_SC_01.jpg?width=1200",
    historia:
      "Menor município de Santa Catarina em extensão territorial, a península de Bombinhas reúne dezenas de praias e reservas marinhas famosas pela transparência da água.",
    epoca: "Dezembro a abril (águas mais quentes e ótima visibilidade para mergulho).",
    valor: "Acesso gratuito às praias. Taxa de Preservação Ambiental (TPA) cobrada por veículo de novembro a abril (~R$ 36 para carros).",
    atracoes: [
      "Praia da Sepultura (snorkeling com peixes coloridos)",
      "Trilha do Morro do Macaco",
      "Praia de Quatro Ilhas e Mariscal",
      "Parque Ambiental Mirante Eco 360°"
    ]
  }
};

/**
 * Gera um SVG em data-URI para fallback caso alguma imagem externa falhe offline.
 */
function criarFallbackSvg(titulo) {
  const textoSeguro = (titulo || "Santa Catarina").replace(/[<>&"']/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#g)"/>
      <circle cx="650" cy="100" r="90" fill="#38bdf8" fill-opacity="0.12"/>
      <path d="M0 350 Q220 270 420 330 T800 300 L800 450 L0 450 Z" fill="#38bdf8" fill-opacity="0.18"/>
      <text x="50%" y="50%" text-anchor="middle" fill="#38bdf8" font-family="sans-serif" font-size="28" font-weight="bold">${textoSeguro}</text>
      <text x="50%" y="58%" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="16">Santa Catarina — Brasil</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Exibe aviso caso o usuário abra diretamente via file:// (YouTube exige http://localhost para embeds)
  const avisoFile = document.getElementById("avisoFileProtocol");
  if (avisoFile && window.location.protocol === "file:") {
    avisoFile.classList.remove("d-none");
  }

  // Atualiza ano atual no rodapé
  const anoEl = document.getElementById("anoAtual");
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  // Fallback automático de imagens
  document.querySelectorAll("img[data-fallback-title]").forEach((img) => {
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "true";
        img.src = criarFallbackSvg(img.dataset.fallbackTitle);
      }
    });
  });

  // Referências do Modal de Informações
  const modalInfoEl = document.getElementById("modalInformacoes");
  const modalInfo = modalInfoEl ? new bootstrap.Modal(modalInfoEl) : null;
  let destinoAtualSelecionado = "";

  // Botões "Saiba Mais" nos cards
  document.querySelectorAll(".btn-saiba-mais").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-destino-id");
      const info = DESTINOS_INFO[id];
      if (!info || !modalInfo) return;

      destinoAtualSelecionado = info.nome;
      document.getElementById("modalInfoCidade").textContent = info.cidade;
      document.getElementById("modalInfoTitulo").textContent = info.nome;

      const modalImg = document.getElementById("modalInfoImagem");
      modalImg.dataset.fallbackApplied = "";
      modalImg.dataset.fallbackTitle = info.nome;
      modalImg.src = info.imagem;
      modalImg.alt = `Foto ampliada de ${info.nome}, ${info.cidade}`;

      document.getElementById("modalInfoEpoca").textContent = info.epoca;
      document.getElementById("modalInfoValor").textContent = info.valor;
      document.getElementById("modalInfoHistoria").textContent = info.historia;

      const listaAtracoes = document.getElementById("modalInfoAtracoes");
      listaAtracoes.innerHTML = "";
      info.atracoes.forEach((atracao) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex align-items-center gap-2";
        li.innerHTML = `<i class="bi bi-check2-circle text-accent"></i><span>${atracao}</span>`;
        listaAtracoes.appendChild(li);
      });

      modalInfo.show();
    });
  });

  // Botão dentro do Modal de Informações que abre o Modal de Contato já preenchido
  const btnInteresse = document.getElementById("btnInteresseDestino");
  const modalContatoEl = document.getElementById("modalContato");
  const modalContato = modalContatoEl ? new bootstrap.Modal(modalContatoEl) : null;

  if (btnInteresse && modalInfo && modalContato) {
    btnInteresse.addEventListener("click", () => {
      modalInfo.hide();
      const selectDestino = document.getElementById("contatoDestino");
      if (selectDestino && destinoAtualSelecionado) {
        selectDestino.value = destinoAtualSelecionado;
      }
      setTimeout(() => modalContato.show(), 220);
    });
  }

  // Filtro por categoria nos cards
  const filterButtons = document.querySelectorAll("[data-filter]");
  const destinoCols = document.querySelectorAll(".destino-col");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filtro = btn.getAttribute("data-filter");
      destinoCols.forEach((col) => {
        const tipo = col.getAttribute("data-tipo");
        const exibir = filtro === "todos" || tipo === filtro;
        col.classList.toggle("d-none", !exibir);
      });
    });
  });

  // Validação e envio do formulário do Modal de Contato
  const formContato = document.getElementById("formContato");
  const contatoFeedback = document.getElementById("contatoFeedback");

  if (formContato) {
    formContato.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!formContato.checkValidity()) {
        formContato.classList.add("was-validated");
        return;
      }

      formContato.classList.remove("was-validated");
      if (contatoFeedback) {
        contatoFeedback.classList.remove("d-none");
      }
      formContato.reset();

      setTimeout(() => {
        if (contatoFeedback) {
          contatoFeedback.classList.add("d-none");
        }
        if (modalContato) {
          modalContato.hide();
        }
      }, 2200);
    });
  }

  // Fecha o menu colapsado no mobile ao clicar em qualquer link
  const navbarCollapse = document.getElementById("navbarMenu");
  if (navbarCollapse) {
    document.querySelectorAll("#navbarMenu .nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
          const collapseInstance =
            bootstrap.Collapse.getInstance(navbarCollapse) ||
            new bootstrap.Collapse(navbarCollapse, { toggle: false });
          collapseInstance.hide();
        }
      });
    });
  }
});
