(function () {
  "use strict";

 
  var JSON_URL = "https://www.correiobraziliense.com.br/_conteudo/jsons/blogs.json";

  // Banco de nomes fictícios usados como autor do card (não são
  // jornalistas reais do Correio Braziliense). Cada nome também
  // define a cor do avatar gerado em initialsAvatar().
  var AUTHOR_NAMES = [
    "Marina Castro",
    "Eduardo Lins",
    "Patrícia Andrade",
    "Rafael Tavares",
    "Camila Duarte",
    "Bruno Faria",
    "Juliana Prado",
    "Gustavo Ramos",
    "Beatriz Nogueira",
    "André Cavalcanti"
  ];

  var AVATAR_COLORS = [
    "#1c5fa8", "#a8431c", "#3c7a4f", "#8a5fa8",
    "#a8821c", "#2f7d8a", "#9c3b56", "#5d6b1c"
  ];

  var MONTHS_PT = [
    "jan.", "fev.", "mar.", "abr.", "mai.", "jun.",
    "jul.", "ago.", "set.", "out.", "nov.", "dez."
  ];

  var FALLBACK_DATA = {
    matia: [
      { "destaque": true, "link": "https://newblogs.correiobraziliense.com.br/vivabrasilia/em-clima-de-copa-versao-brasileira-brasas-inaugura-novo-espaco-no-lago-sul/", "title": "Em clima de Copa, Versão Brasileira Brasas inaugura novo espaço no Lago Sul", "channel": "Viva Brasília", "subject": "", "description": "A estreia da casa na Qi 15 reuniu torcida, samba e comemoração em uma noite marcada pela vitória da Seleção", "img": "https://newblogs.correiobraziliense.com.br/vivabrasilia/wp-content/uploads/sites/4/2024/05/ModeloThumbBlogs_vivabrasilia.jpg", "published": "2026-06-24 12:35:20" },
      { "destaque": true, "link": "https://newblogs.correiobraziliense.com.br/blocodenotas/popular-nas-ruas-e-derrotado-no-congresso-governo-sente-efeitos-da-eleicao-antecipada/", "title": "Popular nas ruas e derrotado no Congresso, governo sente efeitos da eleição antecipada", "channel": "Bloco de Notas", "subject": "", "description": "No mesmo dia em que comemorou mais uma pesquisa de opinião positiva, o governo Lula amargou uma derrota na Câmara com a MP 1.303.", "img": "https://newblogs.correiobraziliense.com.br/blocodenotas/wp-content/uploads/sites/3/2025/05/CAPA_BLOCO-DE-NOTAS_COM-NOME_360x241px.png", "published": "2025-10-08 20:42:59" },
      { "destaque": true, "link": "https://blogs.correiobraziliense.com.br/nosso-parque-da-cidade/cenas/o-clima-da-copa-do-mundo-no-parque/", "title": "O clima da Copa do Mundo no Parque", "channel": "Nosso Parque da Cidade", "subject": "", "description": "Desde o início do mês, Brasília começou a entrar no clima da Copa do Mundo.", "img": "https://blogs.correiobraziliense.com.br/nosso-parque-da-cidade/wp-content/uploads/sites/69/2026/06/Parque_5.jpeg", "published": "2026-06-19 19:34:08" },
      { "destaque": true, "link": "https://blogs.correiobraziliense.com.br/lianasabo/arraia-do-casapark-anima-o-sabado-com-comida-e-danca-tipicas/", "title": "Arraiá do CasaPark anima o sábado com comida e dança típicas", "channel": "Blog Liana Sabo", "subject": "", "description": "Festa junina terá barraquinhas com quitutes e pratos preparados pelos restaurantes e cafés do CasaPark", "img": "https://blogs.correiobraziliense.com.br/lianasabo/wp-content/uploads/sites/25/2026/06/ARRAIA_CASAPARK-485-3360-x-2240-1.jpg", "published": "2026-06-25 09:35:33" },
      { "destaque": true, "link": "https://newblogs.correiobraziliense.com.br/plisse/marca-fig-cool-leather-de-couro-autoral-desembarca-com-loja-pop-up-em-brasilia/", "title": "Marca FIG Cool Leather de couro autoral desembarca com loja pop-up em Brasília", "channel": "Plisse", "subject": "", "description": "A grife FIG Cool Leather ocupa a DA Concept nessa semana, com showroom temporário e programação especial de Dia dos Namorados", "img": "https://newblogs.correiobraziliense.com.br/plisse/wp-content/uploads/sites/2/2024/05/plisseThumb.jpg", "published": "2026-06-12 18:49:58" },
      { "destaque": false, "link": "https://newblogs.correiobraziliense.com.br/blog-da-rosana-hessel/ata-do-copom-ainda-deixa-incertezas-sobre-continuidade-de-corte-de-juros/", "title": "Ata do Copom ainda deixa incertezas sobre continuidade de corte de juros", "channel": "Blog da Rosana Hessel", "subject": "", "description": "Ao justificar a decisão de redução da Selic para 14,25% ao ano, o BC reforçou que entende que a medida é compatível com a meta.", "img": "https://newblogs.correiobraziliense.com.br/blog-da-rosana-hessel/wp-content/uploads/sites/5/2024/06/HOME_360X240PX.png", "published": "2026-06-23 11:35:32" },
      { "destaque": false, "link": "https://blogs.correiobraziliense.com.br/azedo/cautela-e-caldo-de-galinha-nao-farao-mal-a-lula-nesta-copa/", "title": "Cautela e caldo de galinha não farão mal a Lula nesta Copa", "channel": "Blog do Azedo", "subject": "", "description": "A relação entre os presidentes da República e os títulos mundiais nas Copas revela muito sobre a história política do país.", "img": "https://blogs.correiobraziliense.com.br/azedo/wp-content/uploads/sites/20/2026/06/Arrocho.jpg", "published": "2026-06-25 09:33:26" },
      { "destaque": false, "link": "https://blogs.correiobraziliense.com.br/severino/craques-da-poesia/", "title": "Craques da poesia", "channel": "Blog do Severino", "subject": "", "description": "A cada jogo, entro em contagem regressiva dramática.", "img": "", "published": "2026-06-24 18:15:50" },
      { "destaque": false, "link": "https://blogs.correiobraziliense.com.br/conversandosobrevinho/2025/10/27/precisamos-ensinar-as-criancas-a-beber-e-a-cheirar/", "title": "Degustar é aprender — educando o paladar das crianças", "channel": "Conversando sobre vinho", "subject": "", "description": "Conversando com a Madame N fiquei sabendo das suas dificuldades para montar o cardápio do almoço de domingo.", "img": "https://blogs.correiobraziliense.com.br/conversandosobrevinho/wp-content/uploads/sites/70/2025/10/PRECISAMOS-ENSINAR-AS-CRIAN%C3%87AS-A-BEBER-E-A-CHEIRAR.jpg", "published": "2025-10-27 08:00:02" },
      { "destaque": false, "link": "https://blogs.correiobraziliense.com.br/daquilo/como-escolher-a-camisinha-tamanho-errado-pode-comprometer-sexo/", "title": "Como escolher a camisinha? Tamanho errado pode comprometer o momento", "channel": "Blog Daquilo", "subject": "", "description": "Motivado pelo retorno da namorada de uma longa viagem, H. correu para a farmácia em busca de preservativos.", "img": "https://blogs.correiobraziliense.com.br/daquilo/wp-content/uploads/sites/28/2026/03/pexels-foundertips-4462653.jpg", "published": "2026-04-09 14:14:08" }
    ]
  };

  
  function formatDate(publishedRaw) {
    if (!publishedRaw) return "";
    var datePart = publishedRaw.split(" ")[0];
    var parts = datePart.split("-");
    if (parts.length !== 3) return "";
    var day = parseInt(parts[2], 10);
    var monthIndex = parseInt(parts[1], 10) - 1;
    if (isNaN(day) || monthIndex < 0 || monthIndex > 11) return "";
    return day + " de " + MONTHS_PT[monthIndex];
  }

  function initialsAvatar(name, index) {
    var initials = name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); })
      .join("");

    var color = AVATAR_COLORS[index % AVATAR_COLORS.length];

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">' +
      '<circle cx="26" cy="26" r="26" fill="' + color + '"/>' +
      '<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" ' +
      'font-family="Inter, sans-serif" font-size="19" font-weight="600" fill="#fff">' +
      initials + "</text></svg>";

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function mapItemToCard(item, index) {
    var name = AUTHOR_NAMES[index % AUTHOR_NAMES.length];
    return {
      name: name,
      category: (item.channel || "Correio Braziliense").trim(),
      headline: item.title || "",
      date: formatDate(item.published),
      link: item.link || "#",
      avatar: initialsAvatar(name, index)
    };
  }

  function loadColunistas() {
    return fetch(JSON_URL, { mode: "cors" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.matia)) {
          throw new Error("Formato de JSON inesperado");
        }
        return data.matia;
      })
      .catch(function (err) {
        console.warn(
          "[Colunistas] Não foi possível buscar o JSON ao vivo (" + err.message + "). " +
          "Usando o snapshot local de exemplo embutido em script.js."
        );
        return FALLBACK_DATA.matia;
      });
  }
 
  function renderCards(track, items) {
    track.innerHTML = "";

    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "colunistas__empty";
      empty.textContent = "Não há matérias de colunistas para exibir no momento.";
      track.appendChild(empty);
      return;
    }

    items.forEach(function (raw, index) {
      var data = mapItemToCard(raw, index);

      var li = document.createElement("li");
      li.className = "colunistas__item";

      var card = document.createElement("a");
      card.className = "colunista-card";
      card.href = data.link;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      

      var body = document.createElement("div");
      body.className = "colunista-card__body";

      var head = document.createElement("div");
      head.className = "colunista-card__head";

      var avatar = document.createElement("img");
      avatar.className = "colunista-card__avatar";
      avatar.src = data.avatar;
      avatar.alt = data.name;

      var authorBlock = document.createElement("div");
      authorBlock.className = "colunista-card__author";

      var nameEl = document.createElement("p");
      nameEl.className = "colunista-card__name";
      nameEl.textContent = data.name;

      var categoryEl = document.createElement("span");
      categoryEl.className = "colunista-card__category";
      categoryEl.textContent = data.category;

      authorBlock.appendChild(nameEl);
      authorBlock.appendChild(categoryEl);

      head.appendChild(avatar);
      head.appendChild(authorBlock);

      var headline = document.createElement("p");
      headline.className = "colunista-card__headline";
      headline.textContent = data.headline;

      var dateEl = document.createElement("p");
      dateEl.className = "colunista-card__date";
      dateEl.textContent = data.date;

      body.appendChild(head);
      body.appendChild(headline);
      body.appendChild(dateEl);
      card.appendChild(body);

      li.appendChild(card);
      track.appendChild(li);
    });
  }

  function setupCarousel(track, prevBtn, nextBtn) {
    function step() {
      var firstCard = track.querySelector(".colunista-card");
      if (!firstCard) return 360;
      var gap = parseFloat(getComputedStyle(track).gap) || 0;
      return firstCard.getBoundingClientRect().width + gap;
    }

    function updateArrows() {
      var TOLERANCE = 8;
      var maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= TOLERANCE;
      nextBtn.disabled = track.scrollLeft >= maxScroll - TOLERANCE;
    }

    prevBtn.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });

    var scrollRaf = null;
    track.addEventListener("scroll", function () {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(function () {
        updateArrows();
        scrollRaf = null;
      });
    });

    window.addEventListener("resize", updateArrows);


    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        track.scrollBy({ left: step(), behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        track.scrollBy({ left: -step(), behavior: "smooth" });
      }
    });

    var isDown = false;
    var didDrag = false;
    var startX = 0;
    var startScroll = 0;

    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return; 
      isDown = true;
      didDrag = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function (e) {
      if (!isDown) return;
      var delta = e.clientX - startX;
      if (Math.abs(delta) > 4) didDrag = true;
      track.scrollLeft = startScroll - delta;
    });

    function endDrag() {
      if (!isDown) return;
      isDown = false;
      track.classList.remove("is-dragging");
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Evita que o clique no card dispare navegação logo após um arraste
    track.addEventListener(
      "click",
      function (e) {
        if (didDrag) {
          e.preventDefault();
          didDrag = false;
        }
      },
      true
    );

    updateArrows();
  }


  document.addEventListener("DOMContentLoaded", function () {
    var track = document.getElementById("carouselTrack");
    var prevBtn = document.getElementById("prevBtn");
    var nextBtn = document.getElementById("nextBtn");

    loadColunistas().then(function (items) {
      renderCards(track, items);
      setupCarousel(track, prevBtn, nextBtn);
    });
  });
})();
