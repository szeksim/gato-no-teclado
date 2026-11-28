
document.addEventListener("DOMContentLoaded", () => {
  const ITEMS_PER_PAGE = 6;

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

    if (typeof source.filterBR === "boolean" &&
        typeof source.filterLATAM === "boolean") {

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

  function setupCarousel(sources, prefix) {
    const container = document.getElementById(`${prefix}-cards`);
    const previousButton = document.getElementById(`${prefix}-prev`);
    const nextButton = document.getElementById(`${prefix}-next`);
    const counter = document.getElementById(`${prefix}-counter`);

    if (!container || !previousButton || !nextButton || !counter) {
      console.error(`Elementos do carrossel ${prefix} não encontrados.`);
      return;
    }

    let currentPage = 0;
    const totalPages = Math.ceil(sources.length / ITEMS_PER_PAGE);

    function renderPage() {
      container.innerHTML = "";

      const start = currentPage * ITEMS_PER_PAGE;
      const visibleSources = sources.slice(
        start,
        start + ITEMS_PER_PAGE
      );

      visibleSources.forEach(source => {
        container.appendChild(createJobCard(source));
      });

      previousButton.disabled = currentPage === 0;
      nextButton.disabled = currentPage >= totalPages - 1;

      if (sources.length === 0) {
        counter.textContent = "Nenhuma plataforma cadastrada.";
      } else {
        const firstItem = start + 1;
        const lastItem = Math.min(start + ITEMS_PER_PAGE, sources.length);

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
      if (currentPage < totalPages - 1) {
        currentPage++;
        renderPage();
      }
    });

    renderPage();
  }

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

  setupCarousel(generalSources, "general");
  setupCarousel(impactSources, "impact");

  console.log("Gato no Teclado iniciado!");
  console.log("Fontes gerais:", generalSources.length);
  console.log("Fontes de impacto social:", impactSources.length);
});
