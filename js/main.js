
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // NAVEGAÇÃO DINÂMICA
  // =====================================

  const navLinks = document.querySelectorAll(
    ".main-nav .nav-link"
  );

  const sections = document.querySelectorAll(
    "#vagas, #recursos, #joguinho, #contato"
  );

  const header = document.querySelector(".site-header");

  function updateActiveNavigation() {

    // Não destacar nenhum botão no topo da página
    if (window.scrollY < 80) {
      navLinks.forEach(link => {
        link.classList.remove("active");
      });
      return;
    }

    // Verificar se chegou ao final da página
    const pageBottom =
      window.scrollY + window.innerHeight;

    const documentHeight =
      document.documentElement.scrollHeight;

    if (pageBottom >= documentHeight - 5) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#contato"
        );
      });
      return;
    }

    // Identificar a seção atual
    const headerHeight = header
      ? header.offsetHeight
      : 0;

    const activationPoint = headerHeight + 80;

    let currentSection = null;

    sections.forEach(section => {
      const sectionTop =
        section.getBoundingClientRect().top;

      if (sectionTop <= activationPoint) {
        currentSection = section;
      }
    });

    navLinks.forEach(link => {
      const isActive = currentSection &&
        link.getAttribute("href") === `#${currentSection.id}`;

      link.classList.toggle("active", Boolean(isActive));
    });
  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    updateActiveNavigation
  );

  // Verifica o estado inicial
  updateActiveNavigation();


  // =====================================
  // CONFIGURAÇÃO DOS CARROSSÉIS
  // =====================================

  function getItemsPerPage() {
    return window.matchMedia("(max-width: 520px)").matches ? 2 : 6;
  }

  function createJobCard(source) {
    const card = document.createElement("article");
    card.className = "job-card";

    const title = document.createElement("h4");
    title.textContent = source.name;

    const description = document.createElement("p");
    description.className = "job-description";
    description.textContent =
      source.description || "Descrição em breve.";

    const tagsContainer = document.createElement("div");
    tagsContainer.className = "job-tags";

    if (
      typeof source.filterBR === "boolean" &&
      typeof source.filterLATAM === "boolean"
    ) {

      if (source.filterBR) {
        const tagBR = document.createElement("span");
        tagBR.className = "filter-tag filter-br";
        tagBR.textContent = "Filtro BR";
        tagsContainer.appendChild(tagBR);
      }

      if (source.filterLATAM) {
        const tagLATAM = document.createElement("span");
        tagLATAM.className = "filter-tag filter-latam";
        tagLATAM.textContent = "Filtro LATAM";
        tagsContainer.appendChild(tagLATAM);
      }

      if (!source.filterBR && !source.filterLATAM) {
        const tagNone = document.createElement("span");
        tagNone.className = "filter-tag filter-none";
        tagNone.textContent = "Sem filtro";
        tagsContainer.appendChild(tagNone);
      }

    } else {
      const tagPending = document.createElement("span");
      tagPending.className = "filter-tag filter-pending";
      tagPending.textContent = "A verificar";
      tagsContainer.appendChild(tagPending);
    }

    const link = document.createElement("a");
    link.className = "job-link";
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Visitar plataforma →";

    link.setAttribute(
      "aria-label",
      `Visitar ${source.name} em uma nova aba`
    );

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(tagsContainer);

    if (source.observation) {
      const observation = document.createElement("p");
      observation.className = "job-observation";
      observation.textContent = source.observation;
      card.appendChild(observation);
    }

    card.appendChild(link);

    return card;
  }


  function setupCarousel(initialSources, prefix) {
    const container = document.getElementById(`${prefix}-cards`);
    const previousButton = document.getElementById(`${prefix}-prev`);
    const nextButton = document.getElementById(`${prefix}-next`);
    const counter = document.getElementById(`${prefix}-counter`);

    if (!container || !previousButton || !nextButton || !counter) {
      console.error(`Elementos do carrossel ${prefix} não encontrados.`);
      return null;
    }

    let sources = initialSources;
    let currentPage = 0;

    function renderPage() {
      container.innerHTML = "";

      const itemsPerPage = getItemsPerPage();
      const totalPages = Math.ceil(sources.length / itemsPerPage);

      if (currentPage >= totalPages) {
        currentPage = Math.max(0, totalPages - 1);
      }

      const start = currentPage * itemsPerPage;

      const visibleSources = sources.slice(
        start,
        start + itemsPerPage
      );

      visibleSources.forEach(source => {
        container.appendChild(createJobCard(source));
      });

      previousButton.disabled = currentPage === 0;
      nextButton.disabled =
        totalPages === 0 || currentPage >= totalPages - 1;

      if (sources.length === 0) {
        counter.textContent = "Nenhuma plataforma encontrada.";
      } else {
        const firstItem = start + 1;
        const lastItem = Math.min(
          start + itemsPerPage,
          sources.length
        );

        counter.textContent =
          `Mostrando ${firstItem}–${lastItem} de ${sources.length} plataformas`;
      }
    }

    previousButton.addEventListener("click", () => {
      if (currentPage > 0) {
        currentPage--;
        renderPage();
      }
    });

    nextButton.addEventListener("click", () => {
      const totalPages = Math.ceil(
        sources.length / getItemsPerPage()
      );

      if (currentPage < totalPages - 1) {
        currentPage++;
        renderPage();
      }
    });

    const mobileQuery = window.matchMedia("(max-width: 520px)");

    mobileQuery.addEventListener("change", () => {
      currentPage = 0;
      renderPage();
    });

    renderPage();

    return {
      updateSources(newSources) {
        sources = newSources;
        currentPage = 0;
        renderPage();
      }
    };
  }


  // =====================================
  // CARREGAMENTO DAS PLATAFORMAS
  // =====================================

  if (typeof jobSources === "undefined") {
    console.error("Os dados das plataformas não foram encontrados.");
    return;
  }

  const generalSources = jobSources.filter(
    source => source.category === "general"
  );

  const impactSources = jobSources.filter(
    source => source.category === "impact"
  );

  const generalCarousel = setupCarousel(
    generalSources,
    "general"
  );

  const impactCarousel = setupCarousel(
    impactSources,
    "impact"
  );

  
  // =====================================
  // CARROSSEL DE RECURSOS
  // =====================================

  function setupResourcesCarousel() {
    const container = document.getElementById("resources-cards");
    const previousButton = document.getElementById("resources-prev");
    const nextButton = document.getElementById("resources-next");
    const counter = document.getElementById("resources-counter");

    if (!container || !previousButton || !nextButton || !counter) {
      console.error("Elementos do carrossel de recursos não encontrados.");
      return;
    }

    const cards = Array.from(container.children);
    let currentPage = 0;

    function getResourceItemsPerPage() {
      return window.matchMedia("(max-width: 520px)").matches ? 2 : 3;
    }

    function renderResourcesPage() {
      const itemsPerPage = getResourceItemsPerPage();
      const totalPages = Math.ceil(cards.length / itemsPerPage);

      currentPage = Math.min(
        currentPage,
        Math.max(0, totalPages - 1)
      );

      const start = currentPage * itemsPerPage;
      const end = Math.min(start + itemsPerPage, cards.length);

      cards.forEach((card, index) => {
        card.style.display =
          index >= start && index < end ? "flex" : "none";
      });

      previousButton.disabled = currentPage === 0;
      nextButton.disabled =
        totalPages === 0 || currentPage >= totalPages - 1;

      if (cards.length === 0) {
        counter.textContent = "Nenhum recurso encontrado.";
      } else {
        counter.textContent =
          `Mostrando ${start + 1}–${end} de ${cards.length} recursos`;
      }
    }

    previousButton.addEventListener("click", () => {
      if (currentPage > 0) {
        currentPage--;
        renderResourcesPage();
      }
    });

    nextButton.addEventListener("click", () => {
      const totalPages = Math.ceil(
        cards.length / getResourceItemsPerPage()
      );

      if (currentPage < totalPages - 1) {
        currentPage++;
        renderResourcesPage();
      }
    });

    const mobileQuery = window.matchMedia("(max-width: 520px)");

    mobileQuery.addEventListener("change", () => {
      currentPage = 0;
      renderResourcesPage();
    });

    renderResourcesPage();
  }

  setupResourcesCarousel();

  // =====================================
  // FILTROS GLOBAIS
  // =====================================

  const filterRules = {
    all: source => true,

    br: source =>
      source.filterBR === true &&
      source.filterLATAM === false,

    latam: source =>
      source.filterBR === false &&
      source.filterLATAM === true,

    both: source =>
      source.filterBR === true &&
      source.filterLATAM === true,

    none: source =>
      source.filterBR === false &&
      source.filterLATAM === false
  };

  const filterButtons = document.querySelectorAll(
    ".filter-button"
  );

  const clearFiltersButton = document.getElementById(
    "clear-filters"
  );

  function applyFilter(filterName) {
    const filterRule = filterRules[filterName];

    if (!filterRule) {
      console.error(`Filtro desconhecido: ${filterName}`);
      return;
    }

    const filteredGeneral = generalSources.filter(filterRule);
    const filteredImpact = impactSources.filter(filterRule);

    if (generalCarousel) {
      generalCarousel.updateSources(filteredGeneral);
    }

    if (impactCarousel) {
      impactCarousel.updateSources(filteredImpact);
    }

    filterButtons.forEach(button => {
      const isActive = button.dataset.filter === filterName;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    console.log("Filtro aplicado:", filterName);
    console.log("Plataformas gerais:", filteredGeneral.length);
    console.log("Plataformas de impacto:", filteredImpact.length);
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filterName = button.dataset.filter;
      applyFilter(filterName);
    });
  });

  if (clearFiltersButton) {
    clearFiltersButton.addEventListener("click", () => {
      applyFilter("all");
    });
  }


  // =====================================
  // MENSAGENS DE INICIALIZAÇÃO
  // =====================================

  console.log("Gato no Teclado iniciado!");
  console.log("Fontes gerais:", generalSources.length);
  console.log("Fontes de impacto social:", impactSources.length);

});
